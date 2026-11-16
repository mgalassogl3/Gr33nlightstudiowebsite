'use client';

// Server pages can't hand functions to client components, so each
// form's message wording lives here.
import Icon from './Icon';
import MessageForm from './MessageForm';

const topics = ['Commercial video', 'Gear rental', 'Music / GL3 Hub', 'Film (cast, crew, partners)', 'Something else'];

export function ContactForm() {
  return (
    <MessageForm
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'phone', label: 'Phone', type: 'tel', required: true },
        { name: 'topic', label: 'What’s this about?', type: 'select', required: true, options: topics },
        { name: 'company', label: 'Company / brand' },
        { name: 'message', label: 'Tell us about it', type: 'textarea', required: true, full: true },
      ]}
      compose={(v) => ({
        subject: `${v.topic}: ${v.name}`,
        body: [`Hi Gr33nlight! (${v.topic})`, v.message, '', `${v.name}${v.company ? `, ${v.company}` : ''}`, v.phone].join('\n'),
      })}
    />
  );
}

export function ProjectInquiry() {
  return (
    <MessageForm
      submitLabel="Send"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'phone', label: 'Phone', type: 'tel', required: true },
        { name: 'company', label: 'Company / brand' },
        {
          name: 'type',
          label: 'Type of project',
          type: 'select',
          required: true,
          options: ['Brand / promo video', 'Social content', 'Product video', 'Event coverage', 'Other'],
        },
        { name: 'date', label: 'Shoot date or deadline', type: 'text', placeholder: 'e.g. early December' },
        { name: 'budget', label: 'Budget range', type: 'text' },
        { name: 'message', label: 'Tell us about the project', type: 'textarea', required: true, full: true },
      ]}
      compose={(v) => ({
        subject: `Video project: ${v.type}${v.company ? ` for ${v.company}` : ''}`,
        body: [
          `Hi Gr33nlight! Video project inquiry (${v.type}).`,
          v.message,
          v.date && `Timing: ${v.date}`,
          v.budget && `Budget: ${v.budget}`,
          '',
          `${v.name}${v.company ? `, ${v.company}` : ''}`,
          v.phone,
        ]
          .filter((line) => line !== undefined && line !== '')
          .join('\n'),
      })}
    />
  );
}
