import { Question, Reply, Vote, Bookmark } from '../models/community.js';
import { uploadPublic } from '../services/upload.js';
import { ApiError } from '../utils/ApiError.js';

const AUTHOR = { path: 'author', select: 'fullName role district verified' };
const GROUPS = { plants: ['plant', 'garden'], livestock: ['cattle', 'goat', 'pet'], poultry: ['poultry'] };

const visible = async (id, user) => {
  const q = await Question.findById(id);
  if (!q || (q.hidden && user?.role !== 'admin')) throw new ApiError(404, 'Question not found');
  return q;
};

// Adds "id", "upvoted" and "bookmarked" for the current user
async function decorate(docs, user) {
  const ids = docs.map((d) => d._id);
  const [votes, marks] = user
    ? await Promise.all([
        Vote.find({ user: user._id, target: { $in: ids } }),
        Bookmark.find({ user: user._id, question: { $in: ids } }),
      ])
    : [[], []];
  const voted = new Set(votes.map((v) => String(v.target)));
  const saved = new Set(marks.map((m) => String(m.question)));
  return docs.map((d) => {
    const { _id, __v, ...rest } = d.toObject();
    return { id: String(_id), ...rest, upvoted: voted.has(String(_id)), bookmarked: saved.has(String(_id)) };
  });
}

export async function list(req, res) {
  const { q, filter, district, urgent, sort, page } = req.query;
  const where = { hidden: false };
  if (GROUPS[filter]) where.category = { $in: GROUPS[filter] };
  if (filter === 'unanswered') where.replyCount = 0;
  if (filter === 'verified') where.hasVerifiedAnswer = true;
  if (filter === 'bookmarked') {
    if (!req.user) throw new ApiError(401, 'Login required');
    where._id = { $in: await Bookmark.distinct('question', { user: req.user._id }) };
  }
  if (district && district !== 'all') where.district = String(district);
  if (urgent === 'true') where.isUrgent = true;
  if (q) {
    const rx = new RegExp(String(q).slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    where.$or = [{ title: rx }, { body: rx }, { tags: rx }];
  }
  const order = { upvoted: { upvoteCount: -1 }, awaiting: { replyCount: 1 } }[sort] || {};
  const current = Math.max(parseInt(page) || 1, 1);
  const [docs, total] = await Promise.all([
    Question.find(where).sort({ ...order, createdAt: -1 }).skip((current - 1) * 10).limit(10).populate(AUTHOR),
    Question.countDocuments(where),
  ]);
  res.json({ questions: await decorate(docs, req.user), total, page: current, totalPages: Math.ceil(total / 10) || 1 });
}

export async function getOne(req, res) {
  const q = await visible(req.params.id, req.user);
  const replies = await Reply.find({ question: q._id }).sort({ createdAt: 1 }).populate(AUTHOR);
  const [question] = await decorate([await q.populate(AUTHOR)], req.user);
  res.json({ question, replies: await decorate(replies, req.user) });
}

export async function create(req, res) {
  const photoUrls = await Promise.all((req.files || []).map((f) => uploadPublic(f, 'community')));
  const q = await Question.create({ ...req.body, photoUrls, author: req.user._id });
  const [question] = await decorate([await q.populate(AUTHOR)], req.user);
  res.status(201).json({ question });
}

export async function reply(req, res) {
  const q = await visible(req.params.id, req.user);
  const isVerified = ['veterinarian', 'extension_officer'].includes(req.user.role) && req.user.verified;
  const item = await Reply.create({ question: q._id, author: req.user._id, body: req.body.body, isVerified });
  await Question.updateOne({ _id: q._id }, { $inc: { replyCount: 1 }, ...(isVerified && { hasVerifiedAnswer: true }) });
  const [saved] = await decorate([await item.populate(AUTHOR)], req.user);
  res.status(201).json({ reply: saved });
}

// Click once to add, click again to remove
async function toggle(Model, key) {
  if (await Model.findOneAndDelete(key)) return false;
  await Model.create(key);
  return true;
}

const vote = (Model) => async (req, res) => {
  if (!(await Model.exists({ _id: req.params.id }))) throw new ApiError(404, 'Not found');
  const upvoted = await toggle(Vote, { user: req.user._id, target: req.params.id });
  const doc = await Model.findByIdAndUpdate(req.params.id, { $inc: { upvoteCount: upvoted ? 1 : -1 } }, { returnDocument: 'after' });
  res.json({ upvoted, upvoteCount: doc.upvoteCount });
};
export const voteQuestion = vote(Question);
export const voteReply = vote(Reply);

export async function bookmark(req, res) {
  const q = await visible(req.params.id, req.user);
  res.json({ bookmarked: await toggle(Bookmark, { user: req.user._id, question: q._id }) });
}

export async function moderate(req, res) {
  const q = await Question.findByIdAndUpdate(req.params.id, { hidden: req.body.hidden, moderationStatus: req.body.status || 'pending' }, { returnDocument: 'after' });
  if (!q) throw new ApiError(404, 'Question not found');
  res.json({ id: q.id, hidden: q.hidden });
}

export async function remove(req, res) {
  const q = await visible(req.params.id, req.user);
  if (req.user.role !== 'admin' && !q.author.equals(req.user._id)) throw new ApiError(403, 'Access denied');
  const replyIds = await Reply.distinct('_id', { question: q._id });
  await Promise.all([
    Vote.deleteMany({ target: { $in: [q._id, ...replyIds] } }),
    Bookmark.deleteMany({ question: q._id }),
    Reply.deleteMany({ question: q._id }),
    q.deleteOne(),
  ]);
  res.status(204).end();
}
