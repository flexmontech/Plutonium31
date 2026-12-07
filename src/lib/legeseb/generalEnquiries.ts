// Approved general guidance only: no AI inference, account access, or paid API calls.
export const GENERAL_QUESTIONS = [
  "How do I find leads?",
  "Where are email and text samples?",
  "How does lead progress work?",
] as const;

export type EnquiryReply = { text: string; needsSupport: boolean };

const supportReply: EnquiryReply = {
  text: "That needs a support review. I only answer general Plutonium31 enquiries and cannot inspect accounts or resolve technical issues. Please share a brief description with your support contact, but never include passwords, payment details or private prospect data.",
  needsSupport: true,
};

export function answerGeneralEnquiry(question: string): EnquiryReply {
  const q = question.toLowerCase().trim();
  if (/\b(support|human|agent|billing|refund|payment|password|error|broken|bug|crash|not working|can't|cannot|failed|legal|medical)\b/.test(q)) return supportReply;
  const reply = (text: string): EnquiryReply => ({ text, needsSupport: false });
  if (/\b(hello|hi|hey|thanks|thank you)\b/.test(q) && q.split(/\s+/).length < 5) return reply("Hello! I can help with general Plutonium31 questions about finding leads, preparing outreach and tracking progress. What would you like to know?");
  if (/\b(send|sending|automatically|automatic|reply|replies|responses|dial|calling|integration|integrations)\b/.test(q)) return reply("Plutonium31 prepares editable email and SMS drafts and call scripts. It does not send messages, place calls or collect replies. Copy the draft into your own email or messaging service, then record the outcome manually in prospect notes and the pipeline.");
  if (/\b(email|emails|text|texts|sms|letter|letters|outreach|sample|samples|script|scripts|call)\b/.test(q)) return reply("Open Prospects, choose a prospect and assign a campaign. In Outreach drafts, choose email, SMS or call script and a reusable sample. Review and edit the content, then copy it into your own communication service. No messages or calls are sent by Plutonium31.");
  if (/\b(progress|stage|stages|pipeline|won)\b/.test(q)) return reply("Open Prospects and click a prospect's name to see the coloured Lead progress bar. The default stages are Discovered → Active Ready → Pitched → Viewed → Won. Click a stage to update it manually; Outreach & Pipeline shows the same saved stage. Stage names can be changed in Settings.");
  if (/\b(csv|import|imports|b2c|consent|consumer)\b/.test(q)) return reply("Lead Finder includes CSV import with reviewed column mappings and duplicate-email checks. B2C imports require explicit authorization and client-provided or consent-based contacts. Public business listings are not a source of private consumer contacts.");
  if (/\b(qualify|qualification|score|scoring|campaign|campaigns)\b/.test(q)) return reply("Create or edit a campaign in Lead Finder, then assign it to a prospect. Qualification shows the configured matching factors and point breakdown. Missing facts are treated as unknown; the score is guidance, not a guarantee of a sale or a live website audit.");
  if (/\b(demo|saved|storage|workspace|workspaces|sign in|login|log in|settings)\b/.test(q)) return reply("Demo records are saved in this browser only. Sign in and open a live workspace through Settings → workspace access to save records online for that workspace's members. Demo data is separate from live workspace data.");
  if (/\b(find|search|leads|lead|industry|industries|business|businesses|google|maps)\b/.test(q)) return reply("Open Lead Finder, choose your audience and industry, and enter a location. Live Google Maps business search requires sign-in and returns up to 20 listings. Save selected results as prospects. Listings do not guarantee emails or decision-maker details; you can also add prospects manually or import a CSV.");
  if (/\b(plutonium31|overview|purpose|what is|what does)\b/.test(q)) return reply("Plutonium31 helps businesses find prospects, assess suitability, prepare outreach drafts and track lead progress. Lead Finder, Prospects, Outreach & Pipeline and Settings cover that workflow. It is not an autonomous sending or calling agent.");
  return supportReply;
}