import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from './ui/card';
import img1 from 'figma:asset/8aa3ace61ed2bc83af7d301c881bc30c94012e8c.png';
import img2 from 'figma:asset/bd86d4f974caea89b128d60b76c0baf30a8a9ad6.png';
import img3 from 'figma:asset/a7f217a58f5f7f18c4dfe4cb45870bc2605e29cc.png';
import img4 from 'figma:asset/97ac29af37842dd22075062ab980854c650c1fb4.png';
import img5 from 'figma:asset/78e8ea86b824ad2bdcc588f85bb925feeeaa349e.png';
import img6 from 'figma:asset/cb1a5f46ca3aea8d2a3af37b946b3dbc9699a942.png';

export const GallerySection: React.FC = () => {
  const { t } = useLanguage();

  const galleryImages = [
    {
      url: img1,
      caption: t('فريق المتطوعين في خدمة المجتمع', 'Volunteer team serving the community'),
      description: t('لحظة جميلة من فريقنا أمام المسجد استعداداً لمبادرة خيرية', 'A beautiful moment of our team in front of the mosque preparing for a charitable initiative'),
    },
    {
      url: img2,
      caption: t('العمل الميداني التطوعي', 'Field volunteer work'),
      description: t('فريق شباب الخير في زيارة ميدانية لإحدى المبادرات الإنسانية', 'Shabab Al-Khair team on a field visit to one of our humanitarian initiatives'),
    },
    {
      url: img3,
      caption: t('نشاطات مع الأطفال', 'Activities with children'),
      description: t('أوقات سعيدة مع الأطفال في نشاط ترفيهي ضمن مبادراتنا', 'Happy times with children in a recreational activity as part of our initiatives'),
    },
    {
      url: img4,
      caption: t('فريق المتطوعين في المسجد', 'Volunteer team at the mosque'),
      description: t('فريق شباب الخير جاهز للانطلاق في مبادرة تطوعية من المسجد', 'Shabab Al-Khair team ready to launch a volunteer initiative from the mosque'),
    },
    {
      url: img5,
      caption: t('مع الأطفال المستفيدين', 'With beneficiary children'),
      description: t('لقاء جميل مع الأطفال المستفيدين من مبادراتنا الخيرية', 'A beautiful meeting with children benefiting from our charitable initiatives'),
    },
    {
      url: img6,
      caption: t('زيارة دار الضيافة للمسنين', 'Visit to Golden Age Home'),
      description: t('فريقنا التطوعي في زيارة إنسانية لدار الضيافة للمسنين', 'Our volunteer team on a humanitarian visit to the Golden Age Home'),
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('معرض الصور', 'Gallery')}
            </h2>
            <div className="w-20 h-1 bg-teal-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t(
                'لحظات من العطاء والعمل الإنساني لفريق شباب الخير',
                'Moments of giving and humanitarian work by Shabab Al-Khair'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300"
                title={image.description}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white font-semibold p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {image.caption}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};