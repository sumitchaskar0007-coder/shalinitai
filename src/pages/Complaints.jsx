import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import ComplaintForm from '../components/Forms/ComplaintForm';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { COMPLAINT_PAGE } from '../utils/content';

export default function Complaints() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(COMPLAINT_PAGE.title)} subtitle={l(COMPLAINT_PAGE.subtitle)} />

      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 min-w-0 order-2 lg:order-1">
            <Card className="p-4 sm:p-6 md:p-8">
              <ComplaintForm />
            </Card>
          </div>

          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <Card className="p-5 sm:p-6 bg-primary text-white">
              <h3 className="font-bold text-accent mb-3 font-devanagari">
                {l({ en: 'How it works', mr: 'कसे कार्य करते' })}
              </h3>
              <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside font-devanagari">
                <li>{l({ en: 'Fill the complaint form', mr: 'तक्रार फॉर्म भरा' })}</li>
                <li>{l({ en: 'Receive a unique complaint ID', mr: 'अद्वितीय तक्रार आयडी मिळवा' })}</li>
                <li>{l({ en: 'Track status via chatbot', mr: 'चॅटबॉटद्वारे स्थिती तपासा' })}</li>
                <li>{l({ en: 'Get SMS updates when resolved', mr: 'निराकरण झाल्यावर SMS अपडेट' })}</li>
              </ol>
            </Card>

            <Card className="p-5 sm:p-6">
              <h3 className="font-bold text-primary dark:text-white mb-3 font-devanagari">
                {l({ en: 'Complaint Status', mr: 'तक्रार स्थिती' })}
              </h3>
              <ul className="space-y-2 text-sm">
                {COMPLAINT_PAGE.statuses.map((s) => (
                  <li key={s.value} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span className="font-devanagari">{l(s.label)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
