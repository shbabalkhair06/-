import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Heart, Handshake, Users, Share2, HeartHandshake } from 'lucide-react';
import { Card } from './ui/card';
import img1 from 'figma:asset/f528769509c93052fb8cf1edbc1893648c16a19d.png';
import img2 from 'figma:asset/bd86d4f974caea89b128d60b76c0baf30a8a9ad6.png';
import img3 from 'figma:asset/35c9f548ac7690c090588af2fc35c5c54fc18600.png';
import img4 from 'figma:asset/8aa3ace61ed2bc83af7d301c881bc30c94012e8c.png';
import img5 from 'figma:asset/2eb54ccc721e43071cc06ff950056ca5b3a926ed.png';

export const InitiativesSection: React.FC = () => {
  const { t } = useLanguage();

  const initiatives = [
    {
      icon: Heart,
      title: t('إسعاد الأطفال الأيتام', 'Orphan Children Happiness'),
      description: t(
        'مبادرة فريق شباب الخير لإسعاد الأطفال الأيتام ورسم البسمة على وجوههم',
        'Shabab Al-Khair team initiative to bring happiness to orphan children and put smiles on their faces'
      ),
      image: img1,
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: Handshake,
      title: t('التعاون مع مطعم عزوتي', 'Collaboration with Azwati Restaurant'),
      description: t(
        'مبادرة فريق شباب الخير بالتعاون مع مطعم عزوتي لتقديم الخير وتجسيد روح التعاون 🤍',
        'Shabab Al-Khair team initiative in collaboration with Azwati Restaurant to provide goodness and embody the spirit of cooperation 🤍'
      ),
      image: img2,
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Users,
      title: t('مبادرة إنسانية لدعم غزة', 'Humanitarian Initiative for Gaza'),
      description: t(
        'مبادرة فريق شباب الخير الإنسانية لدعم ومساندة أهلنا في غزة',
        'Shabab Al-Khair team humanitarian initiative to support and stand with our people in Gaza'
      ),
      image: img3,
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Share2,
      title: t('التعاون مع وقف ثريد', 'Collaboration with Thread Endowment'),
      description: t(
        'مبادرة فريق شباب الخير مع وقف ثريد تهدف لدعم العمل الخيري ونشر الخير، حيث يساهم التفاعل والوقف في إيصال الرسالة ومشاركة الأجر 🤍',
        'Shabab Al-Khair team initiative with Thread Endowment aims to support charitable work and spread goodness, where interaction and endowment contribute to delivering the message and sharing the reward 🤍'
      ),
      image: img4,
      color: 'bg-teal-100 text-teal-600',
    },
    {
      icon: HeartHandshake,
      title: t('زيارة دار المسنين', 'Visiting the Elderly Home'),
      description: t(
        'فريق شباب الخير في دار المسنين يزرع البسمة والفرح في قلوب كبار السن ❤️',
        'Shabab Al-Khair team at the elderly home planting smiles and joy in the hearts of seniors ❤️'
      ),
      image: img5,
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <section id="initiatives" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('مبادراتنا', 'Our Initiatives')}
            </h2>
            <div className="w-20 h-1 bg-teal-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t(
                'نفخر بتنفيذ العديد من المبادرات الإنسانية والخيرية التي تخدم المجتمع',
                'We are proud to implement many humanitarian and charitable initiatives that serve the community'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={initiative.image}
                    alt={initiative.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className={`inline-flex items-center justify-center w-14 h-14 ${initiative.color} rounded-full mb-4`}>
                    <initiative.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {initiative.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};