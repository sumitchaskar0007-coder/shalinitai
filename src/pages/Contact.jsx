import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { PuneFeaturedImage, PuneImageGrid, PuneGalleryLink } from '../components/Common/PuneImages';
import { SITE } from '../utils/constants';
import { CONTACT_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { l } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(l({ en: 'Please fill all required fields', mr: 'सर्व आवश्यक फील्ड भरा' }));
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success(l({ en: 'Message sent successfully!', mr: 'संदेश यशस्वीरित्या पाठवला!' }));
    setForm({ name: '', email: '', message: '' });
    setLoading(false);
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white text-base min-h-[44px] font-devanagari';

  return (
    <>
      <PageHeader title={l(CONTACT_PAGE.title)} subtitle={l(CONTACT_PAGE.subtitle)} />

      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <Card className="p-4 sm:p-6 md:p-8 min-w-0 order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder={l(CONTACT_PAGE.form.name)}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
                required
              />
              <input
                type="email"
                placeholder={l(CONTACT_PAGE.form.email)}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
                required
              />
              <textarea
                rows={5}
                placeholder={l(CONTACT_PAGE.form.message)}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} min-h-[120px] resize-y`}
                required
              />
              <Button type="submit" disabled={loading} className="w-full sm:w-auto justify-center font-devanagari">
                {loading ? l({ en: 'Sending...', mr: 'पाठवत आहे...' }) : l(CONTACT_PAGE.form.send)}
              </Button>
            </form>
          </Card>

          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2 min-w-0">
            <Card className="p-4 sm:p-5 overflow-hidden">
              <h3 className="font-bold text-primary dark:text-white mb-3 font-devanagari">
                {l({ en: 'Pune Region', mr: 'पुणे परिसर' })}
              </h3>
              <PuneFeaturedImage />
              <div className="mt-4">
                <PuneGalleryLink />
              </div>
            </Card>

            <Card className="p-4 sm:p-5">
              <h3 className="font-bold text-primary dark:text-white mb-3 font-devanagari">
                {l({ en: 'Pune Gallery', mr: 'पुणे गॅलरी' })}
              </h3>
              <PuneImageGrid limit={4} />
            </Card>

            <Card className="p-5 sm:p-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 font-devanagari">
                🕐 {l(SITE.officeHours)}
              </p>
            </Card>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
