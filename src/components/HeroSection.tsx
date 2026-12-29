// Hero 工廠 — H10 Editorial Cover (dots canvas) for Dr. Patrick Wu
import { useMemo, type ReactNode } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { HeroStage, type HeroSlide } from '@/components/hero-stage';

import coverPortrait from '@/assets/lm/dr-wu.png';
import imgPatient from '@/assets/friendly/gallery-patient.webp';
import imgFriendly from '@/assets/friendly/gallery-library.webp';
import imgLM from '@/assets/lm/office-welcome.jpg';
import imgTreatment from '@/assets/friendly/gallery-treatment.webp';

// header is fixed h-16 / md:h-20 (light), the wrapper pads below it
const HERO_H =
  'h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-144px)))]';

const NAVY = 'hsl(220 24% 13%)';
const RED = 'hsl(0 60% 62%)'; // brand accent lifted for contrast on navy

type Cta = { href: string; label: string; icon?: 'phone' };

const btnPrimary =
  'inline-flex items-center gap-2 rounded bg-accent px-7 py-3 font-medium tracking-wide text-accent-foreground transition-opacity hover:opacity-90';
const btnGhost =
  'inline-flex items-center gap-2 rounded border border-white/40 px-6 py-3 font-medium tracking-wide text-white/90 transition-colors hover:border-white hover:text-white';

function Buttons({ primary, secondary, tight = false }: { primary: Cta; secondary?: Cta; tight?: boolean }) {
  const t = tight ? ' max-md:px-4 max-md:text-[15px] max-md:tracking-normal' : '';
  return (
    <div data-hero-in className="flex flex-wrap gap-3 pt-1">
      <a href={primary.href} className={btnPrimary + t}>
        {primary.icon === 'phone' ? <Phone className="h-4 w-4" /> : null}
        {primary.label}
        {primary.icon ? null : <ArrowRight className="h-4 w-4" />}
      </a>
      {secondary && (
        <a href={secondary.href} className={btnGhost + t}>
          {secondary.icon === 'phone' ? <Phone className="h-4 w-4" /> : null}
          {secondary.label}
        </a>
      )}
    </div>
  );
}

/** Photo slides keep the editorial voice: a "story" number, a caption rule, then the headline. */
function Story({
  no, kicker, title, body, primary, secondary, zh, low = false,
}: {
  no: string; kicker: string; title: ReactNode; body: string; primary: Cta; secondary?: Cta; zh: boolean; low?: boolean;
}) {
  return (
    <div className="relative h-full">
    <div className={`section-container relative flex h-full flex-col justify-end gap-5 pb-16 max-md:gap-3.5 md:pb-10 ${low ? 'md:pb-16 lg:justify-center lg:pb-10' : 'md:justify-center'}`}>
      <div data-hero-in className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
        <span className="text-2xl font-extrabold tracking-tight" style={{ color: RED }}>{no}</span>
        <span className="h-px w-10 bg-white/40" />
        {kicker}
      </div>
      <h2
        data-hero-title
        className={`max-w-[640px] text-white ${zh ? 'font-chinese text-[clamp(30px,4vw,52px)] font-bold leading-[1.25] tracking-[0.03em]' : 'text-[clamp(36px,4.8vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em]'}`}
      >
        {title}
      </h2>
      <p data-hero-in className={`max-w-md text-base font-light leading-relaxed text-white/80 md:text-lg ${low ? 'md:max-lg:max-w-sm' : ''}`}>{body}</p>
      <Buttons tight primary={primary} secondary={secondary} />
    </div>
    </div>
  );
}

/** Designed slide: magazine-cover layout on the dot field. Carries the page's only h1. */
function Cover({ zh, L }: { zh: boolean; L: (en: string, zh: string) => string }) {
  return (
    <div className="section-container relative flex h-full flex-col pb-16 pt-6 md:pb-14 md:pt-8">
      {/* issue strip */}
      <div data-hero-in className="flex items-center justify-between border-b border-white/25 pb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 md:text-[11px]">
        <span>{L('No. 02 · Two Clinics', '第 02 期 · 兩間診所')}</span>
        <span className="hidden sm:inline">{L('Vancouver & Richmond', '溫哥華 · 列治文')}</span>
        <span>{L('Est. 2012', '2012 年起')}</span>
      </div>

      <div className="grid flex-1 grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="space-y-5">
          <p data-hero-in className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: RED }}>
            {L('Family & implant dentistry', '家庭牙科 · 植牙')}
          </p>
          {/* masthead */}
          <h1
            data-hero-title
            className="text-[clamp(52px,min(9.2vw,14svh),140px)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-white"
          >
            Dr. Patrick<br />Wu
          </h1>
          <p data-hero-in className={`text-white ${zh ? 'font-chinese text-xl font-medium tracking-[0.2em] md:text-2xl' : 'text-base font-medium uppercase tracking-[0.18em] md:text-xl md:tracking-[0.32em]'}`}>
            {L('Attentive. Sincere. Patient.', '用心。真誠。耐心。')}
          </p>
          <p data-hero-in className="max-w-md text-[15px] font-light leading-relaxed text-white/75 [@media(max-width:767px)_and_(max-height:740px)]:hidden">
            {L(
              'Two established dental clinics serving Vancouver and Richmond, for patients of all ages.',
              '兩間知名牙醫診所，服務溫哥華與列治文，照顧各年齡層的患者。',
            )}
          </p>
          <Buttons
            primary={{ href: '#clinics', label: L('Explore Our Clinics', '探索我們的診所') }}
            secondary={{ href: '#about', label: L('About Dr. Wu', '關於吳醫師') }}
          />
        </div>

        {/* cover inset + cover lines (desktop) */}
        <figure data-hero-in className="relative hidden w-[230px] lg:block xl:w-[260px]">
          <div className="border border-white/30 bg-white/5 p-2">
            <img src={coverPortrait} alt="Dr. Patrick Wu, D.M.D." className="aspect-square w-full object-cover" />
          </div>
          <figcaption className="mt-3 space-y-1.5 text-[11px] leading-snug text-white/70">
            <span className="block font-semibold uppercase tracking-[0.22em] text-white">{L('On the cover', '本期封面')}</span>
            <span className="block">{L('D.M.D., University of Pennsylvania, 2009', '賓夕法尼亞大學牙醫學院 D.M.D.，2009')}</span>
            <span className="block">{L('Clinical Assistant Professor, UBC', '英屬哥倫比亞大學臨床助理教授')}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const HeroSection = () => {
  const { lang } = useLanguage();
  const zh = lang === 'zh';
  const L = (en: string, zhText: string) => (zh ? zhText : en);

  const slides = useMemo<HeroSlide[]>(
    () => [
      {
        kind: 'designed',
        canvas: 'dots',
        reveal: 'fade',
        textFx: 'chars',
        content: <Cover zh={zh} L={L} />,
      },
      {
        kind: 'photo',
        stackM: true,
        src: imgPatient,
        pos: '0% 30%',
        posM: '30% 0%',
        sideD: '57%',
        alt: L('Dr. Patrick Wu checking a young patient’s teeth', '吳柏翰醫師為小朋友檢查牙齒'),
        reveal: 'shutters',
        textFx: 'blur',
        content: (
          <Story
            low
            zh={zh}
            no="01"
            kicker={L('Care for every age', '全家大小的照護')}
            title={zh ? <>從第一顆乳牙，<br />到一輩子的笑容</> : <>From first teeth<br />to lifelong smiles.</>}
            body={L(
              'Gentle, unhurried visits for children, parents and grandparents — with a dentist who takes time to explain.',
              '從孩子到長輩，看診不趕時間，醫師會把每一步說清楚。',
            )}
            primary={{ href: '#services', label: L('Areas of Focus', '服務項目') }}
            secondary={{ href: '#about', label: L('Meet Dr. Wu', '認識吳醫師') }}
          />
        ),
      },
      {
        kind: 'photo',
        stackM: true,
        src: imgFriendly,
        alt: L('Book-lined waiting lounge at Friendly Dental Centre in Richmond', '列治文友善牙醫中心的書牆候診區'),
        reveal: 'circle',
        textFx: 'lines',
        content: (
          <Story
            zh={zh}
            no="02"
            kicker={L('Friendly Dental Centre · Richmond', '友善牙醫中心 · 列治文')}
            title={zh ? <>像走進書店，<br />而不是診所</> : <>A waiting room<br />that feels like a library.</>}
            body={L(
              'A modern, family-focused clinic in Richmond, designed so patients feel calm from the moment they arrive.',
              '位於列治文的現代化家庭牙科診所，從進門那一刻就讓人放鬆。',
            )}
            primary={{ href: '#clinics', label: L('See the Clinic', '看看診所') }}
            secondary={{ href: 'tel:6042738315', label: '604-273-8315', icon: 'phone' }}
          />
        ),
      },
      {
        kind: 'photo',
        stackM: true,
        src: imgLM,
        alt: L('Welcome area at Little Mountain Dental Centre in Vancouver', '溫哥華小山牙醫中心的接待區'),
        reveal: 'diagonal',
        textFx: 'words',
        content: (
          <Story
            zh={zh}
            no="03"
            kicker={L('Little Mountain Dental Centre · Vancouver', '小山牙醫中心 · 溫哥華')}
            title={zh ? <>溫哥華的社區診所，<br />熟悉又安心</> : <>Your neighbourhood<br />clinic in Vancouver.</>}
            body={L(
              'Personalized care with a focus on comfort, precision and long-term oral health.',
              '個人化的照護，專注於舒適、精準與長期口腔健康。',
            )}
            primary={{ href: '#clinics', label: L('See the Clinic', '看看診所') }}
            secondary={{ href: 'tel:6048795612', label: '604-879-5612', icon: 'phone' }}
          />
        ),
      },
      {
        kind: 'photo',
        stackM: true,
        src: imgTreatment,
        alt: L('Bright, modern treatment room with a dental chair', '明亮現代的診療室'),
        reveal: 'zoom',
        textFx: 'blur',
        content: (
          <Story
            zh={zh}
            no="04"
            kicker={L('Implant dentistry', '植牙')}
            title={zh ? <>缺牙的事，<br />別再拖了</> : <>Missing a tooth?<br />Don’t wait on it.</>}
            body={L(
              'Dr. Wu is an Associate Fellow of the American Academy of Implant Dentistry. Book a consultation to see your options.',
              '吳醫師是美國植牙醫學會 Associate Fellow。預約諮詢，了解適合你的方案。',
            )}
            primary={{ href: '/dental-implants', label: L('Dental Implants', '了解植牙') }}
            secondary={{ href: '#clinics', label: L('Book a Visit', '預約看診') }}
          />
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  );

  return (
    <div className="pt-16 md:pt-20" style={{ background: NAVY }}>
      <HeroStage
        key={lang}
        slides={slides}
        className={HERO_H}
        overlay="linear-gradient(90deg, rgba(17,22,33,.86) 0%, rgba(17,22,33,.6) 45%, rgba(17,22,33,.2) 100%)"
        designedBg={`radial-gradient(110% 90% at 82% 40%, hsl(220 24% 22%) 0%, ${NAVY} 60%, hsl(220 26% 9%) 100%)`}
        canvasColor="hsl(215 30% 72%)"
        accent={RED}
        stackBg={NAVY}
      />
    </div>
  );
};

export default HeroSection;
