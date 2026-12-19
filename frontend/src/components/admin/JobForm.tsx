'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Save,
  Loader2,
  ArrowLeft,
  Eye,
  ChevronDown,
  Globe2,
  Plus,
  X,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import { Category, Country, Job } from '@/types';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { JobCard } from '@/components/jobs/JobCard';
import { CustomDropdown, DropdownOption } from '@/components/ui/CustomDropdown';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useToast } from '@/components/ui/ToastProvider';
import { getCountryFlagUrl } from '@/lib/utils';
import { assessJobPostingEligibility } from '@/lib/jobPosting';

interface JobFormProps {
  initialJob?: Job;
  mode: 'create' | 'edit';
}

const slugify = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');

const CURRENCIES = ['SAR', 'AED', 'QAR', 'KWD', 'OMR', 'BHD', 'INR', 'USD', 'EUR', 'GBP'];

const SALARY_PRESETS = [
  'Negotiable (Based on Experience)',
  'Attractive Salary',
];

export const JobForm: React.FC<JobFormProps> = ({ initialJob, mode }) => {
  const router = useRouter();
  const { showToast } = useToast();

  const [countries, setCountries] = useState<Country[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [defaultWhatsapp, setDefaultWhatsapp] = useState('8301067734');
  const [saving, setSaving] = useState(false);
  const [slugEdited, setSlugEdited] = useState(mode === 'edit');
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [roleInput, setRoleInput] = useState('');

  const initialCategoryIds = useMemo(() => {
    if (initialJob?.categories && initialJob.categories.length > 0) {
      return initialJob.categories.map((c) => c._id);
    }
    if (initialJob?.category?._id) {
      return [initialJob.category._id];
    }
    return [] as string[];
  }, [initialJob]);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategoryIds);
  const [jobRoles, setJobRoles] = useState<string[]>(initialJob?.jobRoles || []);

  const [form, setForm] = useState({
    title: initialJob?.title || '',
    slug: initialJob?.slug || '',
    companyName: initialJob?.companyName || '',
    country: initialJob?.country?._id || '',
    city: initialJob?.city || '',
    jobType: initialJob?.jobType || 'Full-Time',
    recruitmentType: initialJob?.recruitmentType || 'Direct Recruitment',
    salaryMin: initialJob?.salaryMin?.toString() || '',
    salaryMax: initialJob?.salaryMax?.toString() || '',
    salaryCurrency: initialJob?.salaryCurrency || 'SAR',
    salaryPeriod: (initialJob?.salaryPeriod || 'Monthly') as 'Monthly' | 'Daily' | 'Hourly',
    salaryDescription: initialJob?.salaryDescription || '',
    shortDescription: initialJob?.shortDescription || '',
    description: initialJob?.description || '',
    responsibilitiesText: (initialJob?.responsibilities || []).join('\n'),
    requirementsText: (initialJob?.requirements || []).join('\n'),
    experience: initialJob?.experience || '',
    qualification: initialJob?.qualification || '',
    ageMin: initialJob?.ageMin?.toString() || '',
    ageMax: initialJob?.ageMax?.toString() || '',
    ageLimit: initialJob?.ageLimit || '',
    languageRequirements: initialJob?.languageRequirements || '',
    gender: initialJob?.gender || '',
    dutyHours: initialJob?.dutyHours || '',
    vacancies: initialJob?.vacancies?.toString() || '',
    accommodation: initialJob?.benefits?.accommodation || '',
    food: initialJob?.benefits?.food || '',
    transportation: initialJob?.benefits?.transportation || '',
    medicalInsurance: initialJob?.benefits?.medicalInsurance || '',
    annualLeave: initialJob?.benefits?.annualLeave || '',
    otherBenefitsText: (initialJob?.benefits?.otherBenefits || []).join('\n'),
    posterImage: initialJob?.posterImage || '',
    thumbnailImage: initialJob?.thumbnailImage || '',
    whatsappNumber: initialJob?.whatsappNumber || '',
    status: initialJob?.status || 'published',
    isFeatured: initialJob?.isFeatured || false,
    isUrgent: initialJob?.isUrgent || false,
    isFreeRecruitment: initialJob?.isFreeRecruitment || false,
    displayOrder: initialJob?.displayOrder?.toString() || '0',
    applicationDeadline: initialJob?.applicationDeadline
      ? initialJob.applicationDeadline.slice(0, 10)
      : '',
    seoTitle: initialJob?.seoTitle || '',
    seoDescription: initialJob?.seoDescription || '',
  });

  useEffect(() => {
    Promise.all([
      apiClient.get('/admin/countries'),
      apiClient.get('/admin/categories'),
      apiClient.get('/admin/settings'),
    ]).then(([cRes, catRes, setRes]) => {
      setCountries(cRes.data.data || []);
      setCategories(catRes.data.data || []);
      if (setRes.data?.data?.whatsappNumber) {
        setDefaultWhatsapp(setRes.data.data.whatsappNumber);
      }
    });
  }, []);

  const updateField = (key: string, value: string | boolean) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'title' && !slugEdited && typeof value === 'string') {
        const selectedCountry = countries.find((c) => c._id === prev.country);
        next.slug = slugify(
          selectedCountry ? `${value}-${selectedCountry.name}` : value
        );
      }
      return next;
    });
  };

  const toggleCategory = (catId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const addRolesFromInput = () => {
    const parts = roleInput
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setJobRoles((prev) => Array.from(new Set([...prev, ...parts])));
    setRoleInput('');
  };

  const removeRole = (role: string) => {
    setJobRoles((prev) => prev.filter((r) => r !== role));
  };

  const toLines = (text: string) =>
    text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

  const countryOptions = useMemo<DropdownOption[]>(
    () =>
      countries.map((c) => {
        const flagUrl = getCountryFlagUrl(c.slug, c.name, c.isoCode, c.flagImage);
        return {
          value: c._id,
          label: c.name,
          icon: (
            <span className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-brand-bg">
              {flagUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={flagUrl} alt={c.name} className="h-full w-full object-cover" />
              ) : (
                <span className="text-[10px]">{c.flag}</span>
              )}
            </span>
          ),
        };
      }),
    [countries]
  );

  const statusOptions: DropdownOption[] = [
    { value: 'published', label: 'Published (Live on Website)' },
    { value: 'draft', label: 'Draft (Hidden)' },
    { value: 'expired', label: 'Expired' },
  ];

  // Live preview Job object synchronized with every form change
  const previewJob = useMemo<Job>(() => {
    const selectedCountry = countries.find((c) => c._id === form.country) || {
      _id: 'preview-country',
      name: 'Saudi Arabia',
      slug: 'saudi-arabia',
      flag: '🇸🇦',
      image: '',
      description: '',
      isActive: true,
      displayOrder: 1,
    };

    const previewCats = categories.filter((c) => selectedCategories.includes(c._id));
    const primaryCat = previewCats[0] || {
      _id: 'preview-cat',
      name: 'Category',
      slug: 'category',
      icon: 'Briefcase',
      description: '',
      isActive: true,
      displayOrder: 1,
    };

    const pendingRoles = roleInput
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    const previewRoles = Array.from(new Set([...jobRoles, ...pendingRoles]));

    return {
      _id: initialJob?._id || 'preview',
      title: form.title || 'Sample Poster / Job Title',
      slug: form.slug || 'sample-job-slug',
      companyName: form.companyName,
      country: selectedCountry,
      city: form.city,
      category: primaryCat,
      categories: previewCats.length > 0 ? previewCats : undefined,
      jobRoles: previewRoles,
      jobType: form.jobType,
      recruitmentType: form.recruitmentType,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
      salaryCurrency: form.salaryCurrency,
      salaryPeriod: form.salaryPeriod,
      salaryDescription: form.salaryDescription || undefined,
      shortDescription: form.shortDescription,
      description: form.description,
      responsibilities: toLines(form.responsibilitiesText),
      requirements: toLines(form.requirementsText),
      experience: form.experience || undefined,
      qualification: form.qualification || undefined,
      ageMin: form.ageMin ? Number(form.ageMin) : undefined,
      ageMax: form.ageMax ? Number(form.ageMax) : undefined,
      ageLimit: form.ageLimit || undefined,
      languageRequirements: form.languageRequirements || undefined,
      gender: form.gender || undefined,
      dutyHours: form.dutyHours || undefined,
      vacancies: form.vacancies ? Number(form.vacancies) : undefined,
      benefits: {
        accommodation: form.accommodation || undefined,
        food: form.food || undefined,
        transportation: form.transportation || undefined,
        medicalInsurance: form.medicalInsurance || undefined,
        annualLeave: form.annualLeave || undefined,
        otherBenefits: toLines(form.otherBenefitsText),
      },
      whatsappNumber: form.whatsappNumber || undefined,
      posterImage: form.posterImage,
      thumbnailImage: form.thumbnailImage,
      status: form.status as Job['status'],
      isFeatured: form.isFeatured,
      isUrgent: form.isUrgent,
      isFreeRecruitment: form.isFreeRecruitment,
      displayOrder: Number(form.displayOrder) || 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }, [form, countries, categories, selectedCategories, jobRoles, roleInput, initialJob?._id]);

  const jobPostingStatus = useMemo(
    () =>
      assessJobPostingEligibility({
        title: previewJob.title,
        companyName: previewJob.companyName,
        description: previewJob.description,
        datePosted: previewJob.publishedAt || previewJob.createdAt,
        countryName: previewJob.country?.name,
        countryIsoCode: previewJob.country?.isoCode,
        city: previewJob.city,
        jobType: previewJob.jobType,
        applicationDeadline: form.applicationDeadline || undefined,
        salaryMin: previewJob.salaryMin,
        salaryMax: previewJob.salaryMax,
        jobRoles: previewJob.jobRoles,
        status: previewJob.status,
      }),
    [previewJob, form.applicationDeadline]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Please enter a Job / Poster Title.', 'error');
      return;
    }
    if (!form.country) {
      showToast('Please select a Country.', 'error');
      return;
    }
    if (selectedCategories.length === 0) {
      showToast('Please select at least one Category.', 'error');
      return;
    }

    // Include any un-submitted comma-separated roles typed in the input box
    const extraRoles = roleInput
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    const finalRoles = Array.from(new Set([...jobRoles, ...extraRoles]));

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug || undefined,
        companyName: form.companyName,
        country: form.country,
        city: form.city,
        category: selectedCategories[0],
        categories: selectedCategories,
        jobRoles: finalRoles,
        jobType: form.jobType,
        recruitmentType: form.recruitmentType,
        salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
        salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
        salaryCurrency: form.salaryCurrency,
        salaryPeriod: form.salaryPeriod,
        salaryDescription: form.salaryDescription || undefined,
        shortDescription: form.shortDescription,
        description: form.description,
        responsibilities: toLines(form.responsibilitiesText),
        requirements: toLines(form.requirementsText),
        experience: form.experience || undefined,
        qualification: form.qualification || undefined,
        ageMin: form.ageMin ? Number(form.ageMin) : undefined,
        ageMax: form.ageMax ? Number(form.ageMax) : undefined,
        ageLimit: form.ageLimit || undefined,
        languageRequirements: form.languageRequirements || undefined,
        gender: form.gender || undefined,
        dutyHours: form.dutyHours || undefined,
        vacancies: form.vacancies ? Number(form.vacancies) : undefined,
        benefits: {
          accommodation: form.accommodation || undefined,
          food: form.food || undefined,
          transportation: form.transportation || undefined,
          medicalInsurance: form.medicalInsurance || undefined,
          annualLeave: form.annualLeave || undefined,
          otherBenefits: toLines(form.otherBenefitsText),
        },
        posterImage: form.posterImage,
        thumbnailImage: form.thumbnailImage,
        whatsappNumber: form.whatsappNumber || undefined,
        status: form.status,
        isFeatured: form.isFeatured,
        isUrgent: form.isUrgent,
        isFreeRecruitment: form.isFreeRecruitment,
        displayOrder: Number(form.displayOrder) || 0,
        applicationDeadline: form.applicationDeadline || undefined,
        seoTitle: form.seoTitle || undefined,
        seoDescription: form.seoDescription || undefined,
      };

      if (mode === 'create') {
        await apiClient.post('/admin/jobs', payload);
        showToast('Job poster published successfully!');
      } else if (initialJob) {
        await apiClient.put(`/admin/jobs/${initialJob._id}`, payload);
        showToast('Job poster updated successfully!');
      }
      router.push('/admin/jobs');
      router.refresh();
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to save job', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleBenefitPreset = (
    key: 'accommodation' | 'food' | 'transportation' | 'medicalInsurance' | 'annualLeave',
    presetValue: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key] ? '' : presetValue,
    }));
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none';
  const labelClass =
    'block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/admin/jobs"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy hover:bg-brand-light"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">
            {mode === 'create' ? 'Post New Job Poster' : 'Edit Job Poster'}
          </h1>
          <p className="text-xs text-brand-muted">
            Upload your poster, pick the country &amp; categories, and publish in seconds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Simplified Form Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Poster Upload */}
          <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-card space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-extrabold text-brand-navy">
                1. Upload Recruitment Poster
              </h2>
              <span className="rounded-lg bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                Never Cropped
              </span>
            </div>

            <ImageUploader
              label="Recruitment Poster Image"
              value={form.posterImage}
              onChange={(url) => updateField('posterImage', url)}
              helperText="Upload the original job poster (JPG, PNG, WEBP up to 4 MB). All roles, salaries, and details on the poster stay clearly readable."
              posterMode
            />
          </div>

          {/* 2. Essential Info: Title, Country, Multiple Categories, Roles */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              2. Title, Country &amp; Categories
            </h2>

            <div>
              <label className={labelClass}>Poster / Job Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. MEP & Construction Vacancies or Return House Driver"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Country *</label>
              <CustomDropdown
                value={form.country}
                onChange={(val) => updateField('country', val)}
                options={countryOptions}
                placeholder="Select Country"
                ariaLabel="Select Country"
                leadingIcon={<Globe2 className="h-4 w-4 text-brand-primary shrink-0" />}
                buttonClassName="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-brand-text hover:bg-white focus:border-brand-primary"
                menuWidthClass="left-0 right-0"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wide text-brand-navy">
                  Categories * (Tap one or more)
                </label>
                {selectedCategories.length > 0 && (
                  <span className="text-[11px] font-bold text-brand-primary">
                    {selectedCategories.length} selected
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategories.includes(cat._id);
                  return (
                    <button
                      key={cat._id}
                      type="button"
                      onClick={() => toggleCategory(cat._id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                        active
                          ? 'border-brand-primary bg-brand-primary text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-brand-navy hover:border-brand-primary/50 hover:bg-brand-light'
                      }`}
                    >
                      <DynamicIcon name={cat.icon} className="h-3.5 w-3.5 shrink-0" />
                      <span>{cat.name}</span>
                      {active && <Check className="h-3.5 w-3.5 ml-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Job Roles Listed in This Poster (Optional — Helps Candidates Search)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addRolesFromInput();
                    }
                  }}
                  placeholder="Type roles separated by comma, e.g. Safety Officer, Rigger, Foreman"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addRolesFromInput}
                  className="inline-flex items-center gap-1 rounded-xl bg-brand-light px-4 py-2.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors shrink-0"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </div>
              {jobRoles.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {jobRoles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-brand-light px-2.5 py-1 text-xs font-bold text-brand-navy"
                    >
                      {role}
                      <button
                        type="button"
                        onClick={() => removeRole(role)}
                        aria-label={`Remove ${role}`}
                        className="text-brand-muted hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Simple Salary & Quick Publishing */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              3. Salary &amp; Publishing
            </h2>

            <div>
              <label className={labelClass}>Salary Display (Optional)</label>
              <input
                type="text"
                value={form.salaryDescription}
                onChange={(e) => updateField('salaryDescription', e.target.value)}
                placeholder="e.g. SAR 5,000 - 6,000 or 1800 SAR or Negotiable"
                className={inputClass}
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {SALARY_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateField('salaryDescription', preset)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                      form.salaryDescription === preset
                        ? 'border-brand-primary bg-brand-light text-brand-primary'
                        : 'border-slate-200 bg-slate-50 text-brand-muted hover:bg-slate-100'
                    }`}
                  >
                    + {preset}
                  </button>
                ))}
                {form.salaryDescription && (
                  <button
                    type="button"
                    onClick={() => updateField('salaryDescription', '')}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isUrgent}
                  onChange={(e) => updateField('isUrgent', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-red-600"
                />
                Urgent Hiring
              </label>

              <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFreeRecruitment}
                  onChange={(e) => updateField('isFreeRecruitment', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-success"
                />
                Free Recruitment
              </label>

              <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => updateField('isFeatured', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-primary"
                />
                Featured
              </label>
            </div>

            <div>
              <label className={labelClass}>Publish Status</label>
              <CustomDropdown
                value={form.status}
                onChange={(val) => updateField('status', val)}
                options={statusOptions}
                ariaLabel="Select Status"
                buttonClassName="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-brand-text hover:bg-white focus:border-brand-primary"
                menuWidthClass="left-0 right-0"
              />
            </div>
          </div>

          {/* 4. Collapsible Optional Details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <button
              type="button"
              onClick={() => setShowMoreDetails((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <h2 className="text-base font-extrabold text-brand-navy">
                  More Details (Optional)
                </h2>
                <p className="text-xs text-brand-muted">
                  Company name, city, duty hours, benefits, description, WhatsApp override &amp; SEO.
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-brand-primary transition-transform ${
                  showMoreDetails ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showMoreDetails && (
              <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Company / Employer Name</label>
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder="e.g. ARM / Core Group"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>City / Location</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Jeddah / Riyadh / Dubai"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Duty Hours</label>
                    <input
                      type="text"
                      value={form.dutyHours}
                      onChange={(e) => updateField('dutyHours', e.target.value)}
                      placeholder="e.g. 8 Hours / Day + OT"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Age Limit</label>
                    <input
                      type="text"
                      value={form.ageLimit}
                      onChange={(e) => updateField('ageLimit', e.target.value)}
                      placeholder="e.g. 25 - 48 Years"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Experience</label>
                    <input
                      type="text"
                      value={form.experience}
                      onChange={(e) => updateField('experience', e.target.value)}
                      placeholder="e.g. 3+ Years Gulf Experience"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Qualification</label>
                    <input
                      type="text"
                      value={form.qualification}
                      onChange={(e) => updateField('qualification', e.target.value)}
                      placeholder="e.g. Diploma / Valid Licence"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Numeric Salary (optional) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
                  <div>
                    <label className={labelClass}>Min Salary (Numeric)</label>
                    <input
                      type="number"
                      min={0}
                      value={form.salaryMin}
                      onChange={(e) => updateField('salaryMin', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Max Salary (Numeric)</label>
                    <input
                      type="number"
                      min={0}
                      value={form.salaryMax}
                      onChange={(e) => updateField('salaryMax', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Currency</label>
                    <select
                      value={form.salaryCurrency}
                      onChange={(e) => updateField('salaryCurrency', e.target.value)}
                      className={inputClass}
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <label className={labelClass}>Quick Benefits</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'accommodation' as const, label: 'Accommodation', preset: 'Provided by Company' },
                      { key: 'transportation' as const, label: 'Transportation', preset: 'Provided by Company' },
                      { key: 'food' as const, label: 'Food Allowance', preset: 'Provided / Allowance' },
                      { key: 'medicalInsurance' as const, label: 'Medical Insurance', preset: 'Provided as per Law' },
                      { key: 'annualLeave' as const, label: 'Annual Leave', preset: 'Paid Annual Leave & Ticket' },
                    ].map((b) => {
                      const active = Boolean(form[b.key]);
                      return (
                        <button
                          key={b.key}
                          type="button"
                          onClick={() => toggleBenefitPreset(b.key, b.preset)}
                          className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                            active
                              ? 'border-brand-primary bg-brand-light text-brand-primary'
                              : 'border-slate-200 bg-slate-50 text-brand-muted hover:bg-slate-100'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {b.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Additional Notes / Description</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Any extra instructions or notes..."
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Job WhatsApp Number (Default: {defaultWhatsapp})
                    </label>
                    <input
                      type="text"
                      value={form.whatsappNumber}
                      onChange={(e) => updateField('whatsappNumber', e.target.value)}
                      placeholder={`Leave blank for ${defaultWhatsapp}`}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Application Closing Date</label>
                    <input
                      type="date"
                      value={form.applicationDeadline}
                      onChange={(e) => updateField('applicationDeadline', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Custom URL Slug (Auto-generated)</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugEdited(true);
                      updateField('slug', e.target.value);
                    }}
                    placeholder="auto-generated-from-title"
                    className={inputClass}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Form Submit Bar */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-card">
            <Link
              href="/admin/jobs"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-brand-navy hover:bg-slate-100 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-navy disabled:opacity-60 transition-colors"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {mode === 'create' ? 'Save & Publish' : 'Update Job'}
            </button>
          </div>
        </div>

        {/* Right Sticky Live Job Card Preview Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-20 space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-blue-200 bg-brand-light px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                <Eye className="h-4 w-4 text-brand-primary" />
                Live Public Job Card Preview
              </div>
              <span className="rounded-lg bg-white px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                Updates Automatically
              </span>
            </div>

            <JobCard
              job={previewJob}
              whatsappNumber={form.whatsappNumber || defaultWhatsapp}
              isPreview
            />

            {/* Compact Non-Blocking Google Jobs SEO Readiness Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                  Google Jobs (JobPosting)
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                    jobPostingStatus.isEligible
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : jobPostingStatus.isMultiRole
                      ? 'bg-blue-50 text-brand-primary border border-blue-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {jobPostingStatus.isEligible
                    ? 'Ready for Google Jobs'
                    : jobPostingStatus.isMultiRole
                    ? 'Multi-Role Poster (Breadcrumbs Only)'
                    : 'Poster-Only (Breadcrumbs Only)'}
                </span>
              </div>

              {jobPostingStatus.isMultiRole ? (
                <p className="text-xs text-brand-muted leading-relaxed">
                  Multiple job roles detected. This page will publish normally with Breadcrumb
                  schema; single-role vacancies with full details qualify for JobPosting rich results.
                </p>
              ) : (
                <>
                  {jobPostingStatus.missingRequired.length > 0 && (
                    <div className="text-xs text-slate-700">
                      <span className="font-bold text-amber-800">Missing Required (Optional for poster): </span>
                      <span>{jobPostingStatus.missingRequired.join(', ')}</span>
                    </div>
                  )}
                  {jobPostingStatus.missingRecommended.length > 0 && (
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-600">Recommended: </span>
                      <span>{jobPostingStatus.missingRecommended.join(', ')}</span>
                    </div>
                  )}
                  {jobPostingStatus.isEligible &&
                    jobPostingStatus.missingRecommended.length === 0 && (
                      <p className="text-xs text-emerald-700 font-medium">
                        All required and recommended JobPosting fields are present.
                      </p>
                    )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
