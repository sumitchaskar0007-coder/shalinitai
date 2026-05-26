/**
 * MongoDB schema reference for Complaint collection
 * Use with Mongoose in Express backend
 */
export const ComplaintSchema = {
  complaintId: { type: 'String', required: true, unique: true },
  name: { type: 'String', required: true },
  mobile: { type: 'String', required: true },
  category: {
    type: 'String',
    enum: ['water', 'garbage', 'roads', 'streetlight', 'drainage', 'other'],
    required: true,
  },
  description: { type: 'String', required: true },
  imageUrl: { type: 'String' },
  status: {
    type: 'String',
    enum: ['submitted', 'in_progress', 'resolved', 'rejected'],
    default: 'submitted',
  },
  remarks: { type: 'String' },
  assignedTo: { type: 'ObjectId', ref: 'Department' },
  createdAt: { type: 'Date', default: 'Date.now' },
  updatedAt: { type: 'Date', default: 'Date.now' },
};

export const UserSchema = {
  email: { type: 'String', required: true, unique: true },
  passwordHash: { type: 'String', required: true },
  role: { type: 'String', enum: ['citizen', 'admin', 'officer'], default: 'citizen' },
  name: { type: 'String' },
  createdAt: { type: 'Date' },
};
