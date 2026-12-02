import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { EducationItem, ExperienceItem, Language, ProfileData } from '../types';

interface ProfileCvModalProps {
  isOpen: boolean;
  lang: Language;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onClose: () => void;
}

export function ProfileCvModal({
  isOpen,
  lang,
  profile,
  onSave,
  onClose,
}: ProfileCvModalProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [newRole, setNewRole] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newPeriod, setNewPeriod] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [newSummary, setNewSummary] = useState('');

  const [newDegree, setNewDegree] = useState('');
  const [newSchool, setNewSchool] = useState('');
  const [newEduPeriod, setNewEduPeriod] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const t =
    lang === 'tr'
      ? {
          title: 'Özgeçmiş, LinkedIn & Fotoğraf Düzenle',
          subtitle:
            'LinkedIn profilinizden fotoğrafınızı yükleyebilir, bağlantınızı ve deneyim/eğitim bilgilerinizi ekleyebilirsiniz.',
          photoLabel: 'Profil Fotoğrafı',
          uploadPhoto: 'Fotoğraf Yükle',
          resetPhoto: 'Varsayılana Dön',
          fullName: 'Ad Soyad',
          linkedinUrl: 'LinkedIn Profil Bağlantısı (https://linkedin.com/in/...)',
          kicker: 'Ünvan / Kısa Başlık',
          headline: 'Ana Başlık',
          bio1: 'Özgeçmiş Özeti (Paragraf 1)',
          bio2: 'Özgeçmiş Özeti (Paragraf 2)',
          expSection: 'İş Deneyimi',
          addExp: 'Deneyim Ekle',
          rolePlaceholder: 'Pozisyon (ör. Senior iOS Engineer)',
          orgPlaceholder: 'Şirket / Kurum',
          periodPlaceholder: 'Dönem (ör. 2022 – 2026)',
          locPlaceholder: 'Şehir',
          summaryPlaceholder: 'Kısa açıklama',
          eduSection: 'Eğitim',
          addEdu: 'Eğitim Ekle',
          degreePlaceholder: 'Bölüm / Derece (ör. Bilgisayar Mühendisliği)',
          schoolPlaceholder: 'Üniversite / Okul',
          eduPeriodPlaceholder: 'Yıllar (ör. 2014 – 2018)',
          save: 'Değişiklikleri Kaydet',
          cancel: 'Vazgeç',
        }
      : {
          title: 'Edit Resume, LinkedIn & Photo',
          subtitle:
            'Upload your LinkedIn profile photo, add your LinkedIn URL, and maintain your work experience and education.',
          photoLabel: 'Profile Photo',
          uploadPhoto: 'Upload Photo',
          resetPhoto: 'Reset Default',
          fullName: 'Full Name',
          linkedinUrl: 'LinkedIn Profile URL (https://linkedin.com/in/...)',
          kicker: 'Role / Tagline',
          headline: 'Hero Headline',
          bio1: 'Biography Summary (Paragraph 1)',
          bio2: 'Biography Summary (Paragraph 2)',
          expSection: 'Work Experience',
          addExp: 'Add Experience',
          rolePlaceholder: 'Role (e.g. Senior iOS Engineer)',
          orgPlaceholder: 'Company / Organization',
          periodPlaceholder: 'Period (e.g. 2022 – 2026)',
          locPlaceholder: 'Location',
          summaryPlaceholder: 'Short summary',
          eduSection: 'Education',
          addEdu: 'Add Education',
          degreePlaceholder: 'Degree / Field of Study',
          schoolPlaceholder: 'University / Institution',
          eduPeriodPlaceholder: 'Years (e.g. 2014 – 2018)',
          save: 'Save Changes',
          cancel: 'Cancel',
        };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSize = 640;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
          setDraft((prev) => ({ ...prev, customPhotoDataUrl: dataUrl }));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddExperience = () => {
    if (!newRole.trim() || !newOrg.trim()) return;
    const item: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: newRole.trim(),
      organization: newOrg.trim(),
      period: newPeriod.trim(),
      location: newLoc.trim(),
      summary: newSummary.trim(),
    };
    setDraft((prev) => ({
      ...prev,
      experiences: [item, ...prev.experiences],
    }));
    setNewRole('');
    setNewOrg('');
    setNewPeriod('');
    setNewLoc('');
    setNewSummary('');
  };

  const handleAddEducation = () => {
    if (!newDegree.trim() || !newSchool.trim()) return;
    const item: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: newDegree.trim(),
      school: newSchool.trim(),
      period: newEduPeriod.trim(),
    };
    setDraft((prev) => ({
      ...prev,
      education: [item, ...prev.education],
    }));
    setNewDegree('');
    setNewSchool('');
    setNewEduPeriod('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 text-zinc-900 dark:text-zinc-100 space-y-6"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h2
              id="profile-modal-title"
              className="text-xl sm:text-2xl font-semibold tracking-tight font-display"
            >
              {t.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {t.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Photo Upload & Basic Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 flex flex-wrap items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
            <div className="space-y-1 flex-1 min-w-[200px]">
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {t.photoLabel}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                JPG / PNG / WebP
              </p>
            </div>
            <label className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 cursor-pointer transition-colors whitespace-nowrap shrink-0">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.uploadPhoto}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
            {draft.customPhotoDataUrl && (
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({ ...prev, customPhotoDataUrl: null }))
                }
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetPhoto}</span>
              </button>
            )}
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.fullName}
            </span>
            <input
              type="text"
              value={draft.fullName}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, fullName: e.target.value }))
              }
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.linkedinUrl}
            </span>
            <input
              type="url"
              value={draft.linkedinUrl}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, linkedinUrl: e.target.value }))
              }
              placeholder="https://www.linkedin.com/in/..."
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.kicker} ({lang.toUpperCase()})
            </span>
            <input
              type="text"
              value={lang === 'tr' ? draft.kickerTr : draft.kickerEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'tr'
                    ? { ...prev, kickerTr: e.target.value }
                    : { ...prev, kickerEn: e.target.value }
                )
              }
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            />
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.headline} ({lang.toUpperCase()})
            </span>
            <input
              type="text"
              value={lang === 'tr' ? draft.headlineTr : draft.headlineEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'tr'
                    ? { ...prev, headlineTr: e.target.value }
                    : { ...prev, headlineEn: e.target.value }
                )
              }
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            />
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.bio1} ({lang.toUpperCase()})
            </span>
            <textarea
              rows={2}
              value={lang === 'tr' ? draft.bio1Tr : draft.bio1En}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'tr'
                    ? { ...prev, bio1Tr: e.target.value }
                    : { ...prev, bio1En: e.target.value }
                )
              }
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            />
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {t.bio2} ({lang.toUpperCase()})
            </span>
            <textarea
              rows={2}
              value={lang === 'tr' ? draft.bio2Tr : draft.bio2En}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'tr'
                    ? { ...prev, bio2Tr: e.target.value }
                    : { ...prev, bio2En: e.target.value }
                )
              }
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            />
          </label>
        </div>

        {/* Work Experience Editor */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {t.expSection}
          </h3>

          {draft.experiences.length > 0 && (
            <div className="space-y-2">
              {draft.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5"
                >
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {exp.role} — {exp.organization}
                    </p>
                    <p className="text-zinc-500 dark:text-zinc-400">
                      {[exp.period, exp.location].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        experiences: prev.experiences.filter((x) => x.id !== exp.id),
                      }))
                    }
                    className="p-1.5 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
                    aria-label="Remove experience"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder={t.rolePlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newOrg}
              onChange={(e) => setNewOrg(e.target.value)}
              placeholder={t.orgPlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newPeriod}
              onChange={(e) => setNewPeriod(e.target.value)}
              placeholder={t.periodPlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newLoc}
              onChange={(e) => setNewLoc(e.target.value)}
              placeholder={t.locPlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder={t.summaryPlaceholder}
              className="sm:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
          </div>
          <button
            type="button"
            onClick={handleAddExperience}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.addExp}</span>
          </button>
        </div>

        {/* Education Editor */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {t.eduSection}
          </h3>

          {draft.education.length > 0 && (
            <div className="space-y-2">
              {draft.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5"
                >
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {edu.degree} — {edu.school}
                    </p>
                    <p className="text-zinc-500 dark:text-zinc-400">{edu.period}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        education: prev.education.filter((x) => x.id !== edu.id),
                      }))
                    }
                    className="p-1.5 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
                    aria-label="Remove education"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newDegree}
              onChange={(e) => setNewDegree(e.target.value)}
              placeholder={t.degreePlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newSchool}
              onChange={(e) => setNewSchool(e.target.value)}
              placeholder={t.schoolPlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <input
              type="text"
              value={newEduPeriod}
              onChange={(e) => setNewEduPeriod(e.target.value)}
              placeholder={t.eduPeriodPlaceholder}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
          </div>
          <button
            type="button"
            onClick={handleAddEducation}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.addEdu}</span>
          </button>
        </div>

        <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="min-h-[40px] px-5 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            {t.save}
          </button>
        </div>
      </form>
    </div>
  );
}
