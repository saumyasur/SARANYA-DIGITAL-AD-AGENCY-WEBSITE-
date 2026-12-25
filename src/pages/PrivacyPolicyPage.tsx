import { useLanguage } from '../context/LanguageContext';
import { BRAND_NAME, PHONE_INTL } from '../data/content';

export function PrivacyPolicyPage() {
  const { lang } = useLanguage();

  const sections =
    lang === 'en'
      ? [
          {
            title: '1. Information We Collect',
            body: `When you submit the enquiry form on ${BRAND_NAME}, we collect your name, business name, mobile number, selected service, and message so that we can respond to your advertising requirement.`,
          },
          {
            title: '2. How We Use Your Information',
            body: 'Your enquiry details are used strictly to contact you regarding your requested service, prepare custom package estimates, and coordinate design or campaign deliverables. We do not sell or rent personal contact details to third parties.',
          },
          {
            title: '3. Local Browser Tools & Uploaded Images',
            body: 'The Thumbnail & Social Image Resizer processes your images strictly inside your browser on your own device; images resized with that tool are not uploaded to our server. Text submitted to the Hashtag Generator is sent securely to our server only to generate suggested hashtags.',
          },
          {
            title: '4. External Links & WhatsApp',
            body: 'Our website provides direct links to phone calls and WhatsApp (wa.me). Once you open WhatsApp or any third-party platform, their respective privacy policies apply.',
          },
          {
            title: '5. Contact & Data Removal',
            body: `If you would like to update or remove an enquiry previously submitted through this website, please contact ${BRAND_NAME} directly at ${PHONE_INTL}.`,
          },
        ]
      : [
          {
            title: '১. আমরা যে তথ্য সংগ্রহ করি',
            body: `আপনি যখন ${BRAND_NAME}-এর অনুসন্ধান ফর্মটি পূরণ করেন, তখন আপনার সাথে যোগাযোগ করার জন্য আমরা আপনার নাম, ব্যবসার নাম, মোবাইল নম্বর, নির্বাচিত পরিষেবা এবং বার্তা সংগ্রহ করি।`,
          },
          {
            title: '২. তথ্যের ব্যবহার',
            body: 'আপনার দেওয়া তথ্য শুধুমাত্র আপনার প্রয়োজনীয় পরিষেবা সম্পর্কে যোগাযোগ করতে এবং কাস্টম প্যাকেজের তথ্য জানাতে ব্যবহৃত হয়। আমরা কোনো তৃতীয় পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি বা শেয়ার করি না।',
          },
          {
            title: '৩. ব্রাউজার-ভিত্তিক ফ্রি টুলস',
            body: 'ইমেজ রিসাইজার টুলটি সম্পূর্ণ আপনার ডিভাইসের ব্রাউজারেই কাজ করে এবং কোনো ছবি সার্ভারে আপলোড হয় না। হ্যাশট্যাগ জেনারেটরে দেওয়া বিষয়টি শুধুমাত্র হ্যাশট্যাগ তৈরির জন্য নিরাপদে সার্ভারে পাঠানো হয়।',
          },
          {
            title: '৪. হোয়াটসঅ্যাপ ও বাহ্যিক লিংক',
            body: 'আমাদের ওয়েবসাইটে সরাসরি ফোন কল ও হোয়াটসঅ্যাপের লিংক রয়েছে। হোয়াটসঅ্যাপ বা অন্য কোনো প্ল্যাটফর্মে প্রবেশ করলে তাদের নিজস্ব গোপনীয়তা নীতি প্রযোজ্য হবে।',
          },
          {
            title: '৫. যোগাযোগ ও তথ্য মুছে ফেলা',
            body: `আপনার পাঠানো কোনো অনুসন্ধানের তথ্য পরিবর্তন বা মুছে ফেলতে চাইলে সরাসরি ${PHONE_INTL} নম্বরে যোগাযোগ করুন।`,
          },
        ];

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-brand-light/70 border-b border-brand-border py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
            {lang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}
          </h1>
          <p className="mt-2 text-sm text-brand-muted">
            {BRAND_NAME} · {PHONE_INTL}
          </p>
        </div>
      </section>

      <article className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {sections.map((sec) => (
          <section key={sec.title} className="pb-6 border-b border-brand-border last:border-b-0">
            <h2 className="text-xl font-bold text-brand-primary mb-2.5">{sec.title}</h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
