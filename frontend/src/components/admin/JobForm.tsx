'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Loader2, ArrowLeft, Eye, ChevronDown, Globe2, Layers, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import { Category, Country, Job } from '@/types';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { JobCard } from '@/components/jobs/JobCard';
import { CustomDropdown, DropdownOption } from '@/components/ui/CustomDropdown';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useToast } from '@/components/ui/ToastProvider';
import { getCountryFlagUrl } from '@/lib/utils';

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

export const JobForm: React.FC<JobFormProps> = ({ initialJob, mode }) => {
  const router = useRouter();
  const { showToast } = useToast();

  const [countries, setCountries] = useState<Country[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [defaultWhatsapp, setDefaultWhatsapp] = useState('8301067734');
  const [saving, setSaving] = useState(false);
  const [slugEdited, setSlugEdited] = useState(mode === 'edit');
  const [showAdvancedSeo, setShowAdvancedSeo] = useState(false);

  const [form, setForm] = useState({
    title: initialJob?.title || '',
    slug: initialJob?.slug || '',
    companyName: initialJob?.companyName || '',
    country: initialJob?.country?._id || '',
    city: initialJob?.city || '',
    category: initialJob?.category?._id || '',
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

  const categoryOptions = useMemo<DropdownOption[]>(
    () =>
      categories.map((cat) => ({
        value: cat._id,
        label: cat.name,
        icon: (
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
          </span>
        ),
      })),
    [categories]
  );

  const jobTypeOptions: DropdownOption[] = [
    { value: 'Full-Time', label: 'Full-Time' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Part-Time', label: 'Part-Time' },
    { value: 'Temporary', label: 'Temporary' },
    { value: 'Project-Based', label: 'Project-Based' },
  ];

  const currencyOptions: DropdownOption[] = CURRENCIES.map((cur) => ({
    value: cur,
    label: cur,
  }));

  const periodOptions: DropdownOption[] = [
    { value: 'Monthly', label: 'Monthly' },
    { value: 'Daily', label: 'Daily' },
    { value: 'Hourly', label: 'Hourly' },
  ];

  const statusOptions: DropdownOption[] = [
    { value: 'published', label: 'Published' },
    { value: 'draft', label: 'Draft' },
    { value: 'expired', label: 'Expired' },
  ];

  // Build live preview Job object synchronized with every form change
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

    const selectedCategory = categories.find((c) => c._id === form.category) || {
      _id: 'preview-cat',
      name: 'Category',
      slug: 'category',
      icon: 'Briefcase',
      description: '',
      isActive: true,
      displayOrder: 1,
    };

    return {
      _id: initialJob?._id || 'preview',
      title: form.title || 'Sample Job Title',
      slug: form.slug || 'sample-job-slug',
      companyName: form.companyName || (form.title ? '' : 'Employer / Company Name'),
      country: selectedCountry,
      city: form.city,
      category: selectedCategory,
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
  }, [form, countries, categories, initialJob?._id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.country || !form.category) {
      showToast('Please fill in Job Title, Country, and Category.', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: form.slug || undefined,
        companyName: form.companyName,
        country: form.country,
        city: form.city,
        category: form.category,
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
        thumbnailImage: form.thumbnailImage || form.posterImage,
        status: form.status,
        isFeatured: form.isFeatured,
        isUrgent: form.isUrgent,
        isFreeRecruitment: form.isFreeRecruitment,
        displayOrder: form.displayOrder ? Number(form.displayOrder) : 0,
        applicationDeadline: form.applicationDeadline || undefined,
        seoTitle: form.seoTitle || undefined,
        seoDescription: form.seoDescription || undefined,
      };

      if (mode === 'create') {
        await apiClient.post('/admin/jobs', payload);
        showToast('Job created successfully!');
      } else if (initialJob) {
        await apiClient.put(`/admin/jobs/${initialJob._id}`, payload);
        showToast('Job updated successfully!');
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
    field: 'accommodation' | 'food' | 'transportation' | 'medicalInsurance' | 'annualLeave',
    presetText: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field] ? '' : presetText,
    }));
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none';
  const labelClass = 'block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/jobs"
            className="rounded-xl border border-slate-200 bg-white p-2 text-brand-navy hover:bg-brand-light"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-brand-navy">
              {mode === 'create' ? 'Create New Job Vacancy' : 'Edit Job Vacancy'}
            </h1>
            <p className="text-xs text-brand-muted">
              Upload the recruitment poster, fill structured details, and inspect the live card preview on the right.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-brand-navy disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {mode === 'create' ? 'Save & Publish Job' : 'Update Job'}
        </button>
      </div>

      {/* 2-Column Workspace: Form Left, Live Preview Right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Form Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* B. Prominent Poster Management */}
          <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Recruitment Poster Upload (Primary Card Visual)
            </h2>
            <ImageUploader
              label="Original Recruitment Poster (3:4 Portrait Recommended)"
              value={form.posterImage}
              onChange={(url) => updateField('posterImage', url)}
              posterMode
              helperText="Original poster is displayed with object-fit: contain — never cropped or distorted."
            />
          </div>

          {/* A. Basic Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Job Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="e.g. Civil Site Engineer"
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
                  menuWidthClass="left-0 right-0 sm:w-full"
                />
              </div>
              <div>
                <label className={labelClass}>Category *</label>
                <CustomDropdown
                  value={form.category}
                  onChange={(val) => updateField('category', val)}
                  options={categoryOptions}
                  placeholder="Select Category"
                  ariaLabel="Select Category"
                  leadingIcon={<Layers className="h-4 w-4 text-brand-primary shrink-0" />}
                  menuWidthClass="left-0 right-0 sm:w-full"
                />
              </div>
              <div>
                <label className={labelClass}>Employer / Company Name (Optional)</label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => updateField('companyName', e.target.value)}
                  placeholder="e.g. Gulf Constructions LLC"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>City / Work Location (Optional)</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Jeddah / Riyadh"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Employment Type (Optional)</label>
                <CustomDropdown
                  value={form.jobType}
                  onChange={(val) => updateField('jobType', val)}
                  options={jobTypeOptions}
                  ariaLabel="Employment Type"
                  leadingIcon={<Briefcase className="h-4 w-4 text-brand-primary shrink-0" />}
                  menuWidthClass="left-0 right-0 sm:w-full"
                />
              </div>
              <div>
                <label className={labelClass}>Recruitment Type (Optional)</label>
                <input
                  type="text"
                  value={form.recruitmentType}
                  onChange={(e) => updateField('recruitmentType', e.target.value)}
                  placeholder="Direct Recruitment / Free Recruitment"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Full Job Description (Optional)</label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Describe the role, project, and key job overview (optional)..."
                className={inputClass}
              />
            </div>
          </div>

          {/* C. Salary Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Salary Information
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className={labelClass}>Min Salary</label>
                <input
                  type="number"
                  min={0}
                  value={form.salaryMin}
                  onChange={(e) => updateField('salaryMin', e.target.value)}
                  placeholder="1000"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Salary (Opt)</label>
                <input
                  type="number"
                  min={0}
                  value={form.salaryMax}
                  onChange={(e) => updateField('salaryMax', e.target.value)}
                  placeholder="1500"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Currency</label>
                <CustomDropdown
                  value={form.salaryCurrency}
                  onChange={(val) => updateField('salaryCurrency', val)}
                  options={currencyOptions}
                  ariaLabel="Currency"
                  menuWidthClass="left-0 w-36"
                />
              </div>
              <div>
                <label className={labelClass}>Period</label>
                <CustomDropdown
                  value={form.salaryPeriod}
                  onChange={(val) => updateField('salaryPeriod', val)}
                  options={periodOptions}
                  ariaLabel="Salary Period"
                  menuWidthClass="left-0 w-40"
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Additional Salary Notes (Overrides formatted range if filled)</label>
              <input
                type="text"
                value={form.salaryDescription}
                onChange={(e) => updateField('salaryDescription', e.target.value)}
                placeholder="e.g. SAR 1,000 + 200 / Month or + Overtime + Food"
                className={inputClass}
              />
            </div>
          </div>

          {/* D. Job Requirements */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Job Requirements &amp; Criteria
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Duty Hours</label>
                <input
                  type="text"
                  value={form.dutyHours}
                  onChange={(e) => updateField('dutyHours', e.target.value)}
                  placeholder="8 Hours / Day"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Qualification</label>
                <input
                  type="text"
                  value={form.qualification}
                  onChange={(e) => updateField('qualification', e.target.value)}
                  placeholder="B.E / B.Tech / ITI"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Experience</label>
                <input
                  type="text"
                  value={form.experience}
                  onChange={(e) => updateField('experience', e.target.value)}
                  placeholder="Min. 3 - 5 Years"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Age Minimum</label>
                <input
                  type="number"
                  min={18}
                  value={form.ageMin}
                  onChange={(e) => updateField('ageMin', e.target.value)}
                  placeholder="22"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Age Maximum</label>
                <input
                  type="number"
                  min={18}
                  value={form.ageMax}
                  onChange={(e) => updateField('ageMax', e.target.value)}
                  placeholder="40"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Age Display Note (Opt)</label>
                <input
                  type="text"
                  value={form.ageLimit}
                  onChange={(e) => updateField('ageLimit', e.target.value)}
                  placeholder="Below 40 Years"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Language Requirements</label>
                <input
                  type="text"
                  value={form.languageRequirements}
                  onChange={(e) => updateField('languageRequirements', e.target.value)}
                  placeholder="Basic English / Arabic"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Gender (Optional)</label>
                <input
                  type="text"
                  value={form.gender}
                  onChange={(e) => updateField('gender', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>No. of Vacancies</label>
                <input
                  type="number"
                  min={1}
                  value={form.vacancies}
                  onChange={(e) => updateField('vacancies', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Responsibilities (one per line)</label>
                <textarea
                  rows={3}
                  value={form.responsibilitiesText}
                  onChange={(e) => updateField('responsibilitiesText', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Other Requirements (one per line)</label>
                <textarea
                  rows={3}
                  value={form.requirementsText}
                  onChange={(e) => updateField('requirementsText', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* E. Selectable Benefits */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Benefits (Quick Select + Custom Details)
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {[
                { key: 'accommodation' as const, label: 'Accommodation', preset: 'Provided by Company' },
                { key: 'transportation' as const, label: 'Transportation', preset: 'Provided by Company' },
                { key: 'food' as const, label: 'Food Allowance', preset: 'Food / Allowance Included' },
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div>
                <label className={labelClass}>Accommodation</label>
                <input
                  type="text"
                  value={form.accommodation}
                  onChange={(e) => updateField('accommodation', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Transportation</label>
                <input
                  type="text"
                  value={form.transportation}
                  onChange={(e) => updateField('transportation', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Food Allowance</label>
                <input
                  type="text"
                  value={form.food}
                  onChange={(e) => updateField('food', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Medical Insurance</label>
                <input
                  type="text"
                  value={form.medicalInsurance}
                  onChange={(e) => updateField('medicalInsurance', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Annual Leave</label>
                <input
                  type="text"
                  value={form.annualLeave}
                  onChange={(e) => updateField('annualLeave', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Other Benefits (one per line)</label>
                <textarea
                  rows={2}
                  value={form.otherBenefitsText}
                  onChange={(e) => updateField('otherBenefitsText', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* F & G. Publishing, WhatsApp & SEO */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
              Publishing, Status &amp; WhatsApp
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Status</label>
                <CustomDropdown
                  value={form.status}
                  onChange={(val) => updateField('status', val)}
                  options={statusOptions}
                  ariaLabel="Job Status"
                  menuWidthClass="left-0 w-44"
                />
              </div>
              <div>
                <label className={labelClass}>Closing Date</label>
                <input
                  type="date"
                  value={form.applicationDeadline}
                  onChange={(e) => updateField('applicationDeadline', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Display Priority</label>
                <input
                  type="number"
                  min={0}
                  value={form.displayOrder}
                  onChange={(e) => updateField('displayOrder', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isUrgent}
                  onChange={(e) => updateField('isUrgent', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-red-600"
                />
                Urgent Hiring
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => updateField('isFeatured', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-amber-500"
                />
                Featured Job
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFreeRecruitment}
                  onChange={(e) => updateField('isFreeRecruitment', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-success"
                />
                Free Recruitment
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Job-Specific WhatsApp Number (Optional — defaults to {defaultWhatsapp})
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
                placeholder={`Leave blank to use default (${defaultWhatsapp})`}
                className={inputClass}
              />
            </div>

            {/* Collapsible Advanced SEO & Custom URL Settings */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAdvancedSeo((prev) => !prev)}
                className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wide text-brand-muted hover:text-brand-navy py-1"
              >
                <span>Advanced SEO &amp; Custom URL Settings (Optional)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showAdvancedSeo ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showAdvancedSeo && (
                <div className="mt-3 space-y-4">
                  <div>
                    <label className={labelClass}>
                      Custom URL Slug (Auto-generated if left as-is)
                    </label>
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
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>SEO Title (Optional)</label>
                      <input
                        type="text"
                        value={form.seoTitle}
                        onChange={(e) => updateField('seoTitle', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>SEO Description (Optional)</label>
                      <input
                        type="text"
                        value={form.seoDescription}
                        onChange={(e) => updateField('seoDescription', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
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
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                Updates Automatically
              </span>
            </div>

            <JobCard
              job={previewJob}
              whatsappNumber={form.whatsappNumber || defaultWhatsapp}
              isPreview
            />
          </div>
        </div>
      </div>
    </form>
  );
};
