export const enquiryEmailHref = "mailto:enquiry@washstudiolaundry.com.my";
const enquiryCc = "deric@washstudiolaundry.com.my";

export function createEnquiryEmailDraft(subject: string, message: string): string {
  const body = message.replace(/\r?\n/g, "\r\n");
  return `${enquiryEmailHref}?cc=${enquiryCc}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
