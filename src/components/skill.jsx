import { useState } from 'react';
import { motion as M } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { SectionHeader } from './ui';
import { easeOutExpo } from '../lib/motion';

import sertif1 from '../assets/sertif1.png';
import sertif2 from '../assets/sertif2.png';
import sertif3 from '../assets/sertif3.png';
import sertif4 from '../assets/sertif4.png';
import sertif5 from '../assets/sertif5.png';
import nineRouterLogo from '../assets/9router.svg';

const tombol = ['Skills', 'Certificate', 'Tools'];

const content = {
  Skills: [
    { name: 'Javascript', gambar: 'https://www.w3schools.com/js/img_javascript_480.jpg', persen: 90 },
    {
      name: 'Python',
      gambar: 'https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/community/logos/python-logo-only.png',
      persen: 31,
    },
    { name: 'PHP', gambar: 'https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg', persen: 37 },
    {
      name: 'React',
      gambar:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/960px-React-icon.svg.png?_=20220125121207',
      persen: 46,
    },
    {
      name: 'Flutter',
      gambar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Flutter_logo.svg/250px-Flutter_logo.svg.png',
      persen: 67,
    },
  ],
  Certificate: [
    { name: 'Codelamp Game Developer Certificate', gambar: sertif1 },
    { name: 'IDNetworks Capture The Flag Certificate', gambar: sertif2 },
    { name: 'Codelamp Game Developer Market Certificate', gambar: sertif3 },
    { name: 'Codelamp Game Developer Road Map Certificate', gambar: sertif4 },
    { name: 'Belajar Dasar Pemrograman Web', gambar: sertif5 },
  ],
  Tools: [
    {
      name: 'Visual Studio Code',
      gambar:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Visual_Studio_Code_1.35_icon.svg/960px-Visual_Studio_Code_1.35_icon.svg.png',
    },
    {
      name: 'Git & GitHub',
      gambar: 'https://img.icons8.com/ios11/512/FFFFFF/github.png',
    },
    { name: 'Figma', gambar: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
    {
      name: 'Android Studio',
      gambar:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Android_Studio_icon_%282023%29.svg/1280px-Android_Studio_icon_%282023%29.svg.png',
    },
    {
      name: 'Hermes Agent',
      gambar:
        'https://web-assets.nousresearch.com/marketing/d658d7d78f65a8885b382f75fa0f44bc26e33c45/assets/hermes-landing/teams/hermes-wing.svg',
    },
    {
      name: '9Router',
      gambar: nineRouterLogo,
    },
    {
      name: 'Laragon',
      gambar: 'https://cdn.simpleicons.org/laragon',
    },
    {
      name: 'MySQL',
      gambar: 'https://cdn.simpleicons.org/mysql',
    },
  ],
};

const SkillRow = ({ name, gambar, persen }) => (
  <div className="skill">
    <img className="skill__icon" src={gambar} alt="" loading="lazy" aria-hidden="true" />
    <div>
      <span className="skill__name">{name}</span>
      <div className="skill__bar">
        <M.span
          className="skill__fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${persen}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: easeOutExpo }}
        />
      </div>
    </div>
    <span className="skill__pct">{persen}%</span>
  </div>
);

const CertificateCard = ({ name, gambar }) => (
  <figure className="cert">
    <figcaption>{name}</figcaption>
    <img src={gambar} alt={name} loading="lazy" />
  </figure>
);

const ToolCard = ({ name, gambar }) => (
  <div className="tool">
    <img src={gambar} alt="" loading="lazy" aria-hidden="true" />
    <span>{name}</span>
  </div>
);

export default function Skills() {
  const [activeTab, setActiveTab] = useState(tombol[0]);
  const items = content[activeTab];

  const renderContent = () => {
    if (activeTab === 'Skills') {
      return (
        <div>
          {items.map((item) => (
            <SkillRow key={item.name} {...item} />
          ))}
        </div>
      );
    }

    if (activeTab === 'Certificate') {
      return (
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 1.4 }, 1200: { slidesPerView: 2 } }}
          navigation
          pagination={{ clickable: true }}
          loop
          className="cert-swiper"
        >
          {items.map((item) => (
            <SwiperSlide key={item.name}>
              <CertificateCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      );
    }

    return (
      <div className="tools">
        {items.map((item) => (
          <ToolCard key={item.name} {...item} />
        ))}
      </div>
    );
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Expertise"
          meta="Stack"
          title={
            <>
              My <em className="serif accent">Expertise</em>
            </>
          }
        />

        <div role="tablist" aria-label="Expertise category" className="tabs">
          {tombol.map((tab, i) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`tab-${tab}`}
              aria-selected={activeTab === tab}
              aria-controls={`panel-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`tab ${activeTab === tab ? 'is-active' : ''}`}
            >
              <span className="tab__num">{String(i + 1).padStart(2, '0')}</span>
              {tab}
            </button>
          ))}
        </div>

        <M.div
          key={activeTab}
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="expertise__panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <p className="expertise__title">{activeTab}</p>
          {renderContent()}
        </M.div>
      </div>
    </section>
  );
}