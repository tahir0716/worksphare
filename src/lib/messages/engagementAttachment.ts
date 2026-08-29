export type EngagementAttachment = {
  name: string;
  size: string;
  type: string;
  title: string;
  sections: Array<{ heading: string; body: string }>;
};

export type EngagementAttachmentHolder = {
  attachmentFile?: EngagementAttachment;
};
