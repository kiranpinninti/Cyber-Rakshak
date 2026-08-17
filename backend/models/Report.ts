import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  userId: mongoose.Types.ObjectId;
  fraudType: string;
  description: string;
  incidentDate: Date;
  amountLost?: number;
  stateLocation: string;
  evidenceUrl?: string; // Optional if we store it
  status: 'Pending' | 'Under Review' | 'Resolved' | 'Closed';
  reportId: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fraudType: { type: String, required: true },
    description: { type: String, required: true },
    incidentDate: { type: Date, required: true },
    amountLost: { type: Number },
    stateLocation: { type: String, required: true },
    evidenceUrl: { type: String },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Resolved', 'Closed'],
      default: 'Pending',
    },
    reportId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Report = mongoose.model<IReport>('Report', ReportSchema);
