'use client';

import { useState, useRef } from 'react';
import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { ChevronLeft, Upload, Camera, X, Check, AlertCircle, Eye } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type VerificationMethod = 'id_card' | 'college_email' | null;

interface FormData {
  fullName: string;
  dateOfBirth: string;
  age: string;
  gender: string;
  mobile: string;
  email: string;
  collegeName: string;
  course: string;
  rollNumber: string;
  studentId: string;
  verificationMethod: VerificationMethod;
  collegeEmail: string;
  idCardFile: File | null;
  idCardPreview: string | null;
}

interface Errors {
  [key: string]: string;
}

export default function MembershipRegisterPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>({
    fullName: '', dateOfBirth: '', age: '', gender: '',
    mobile: '', email: '', collegeName: '', course: '',
    rollNumber: '', studentId: '', verificationMethod: null,
    collegeEmail: '', idCardFile: null, idCardPreview: null,
  });
  const [errors, setErrors] = useState<Errors>({});

  const update = (key: keyof FormData, value: string | File | null | VerificationMethod) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  };

  const validateStep1 = () => {
    const e: Errors = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.dateOfBirth) e.dateOfBirth = 'Date of birth is required';
    if (!form.gender) e.gender = 'Gender is required';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter valid email address';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Errors = {};
    if (!form.collegeName.trim()) e.collegeName = 'College name is required';
    if (!form.course.trim()) e.course = 'Course is required';
    if (!form.rollNumber.trim()) e.rollNumber = 'Roll number is required';
    if (!form.studentId.trim()) e.studentId = 'Student ID is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    const e: Errors = {};
    if (!form.verificationMethod) { e.verificationMethod = 'Select a verification method'; }
    else if (form.verificationMethod === 'id_card' && !form.idCardFile) {
      e.idCardFile = 'Please upload your college ID';
    } else if (form.verificationMethod === 'college_email') {
      if (!form.collegeEmail.trim()) e.collegeEmail = 'College email is required';
      else if (!form.collegeEmail.includes('.edu') && !form.collegeEmail.includes('ac.in')) {
        e.collegeEmail = 'Must be a valid college email (.edu or .ac.in)';
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update('idCardFile', file);
      setForm((f) => ({ ...f, idCardPreview: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
          <Check className="w-12 h-12 text-secondary" />
        </div>
        <h2 className="font-bold text-2xl text-center mb-2">Application Submitted!</h2>
        <p className="text-muted-foreground text-center text-sm max-w-xs mb-8">
          Your student membership application is under review. We will notify you within 24-48 hours.
        </p>
        <Link href="/membership" className="w-full max-w-xs py-4 gradient-primary text-white rounded-2xl font-bold text-center block">
          Back to Membership
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/membership" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg text-foreground">Register Membership</h1>
            <p className="text-xs text-muted-foreground">Step {step} of 3</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={cn(
                'h-1.5 flex-1 rounded-full transition-all duration-500',
                s <= step ? 'bg-primary' : 'bg-muted'
              )}
            />
          ))}
        </div>

        {step === 1 && <PersonalInfoStep form={form} errors={errors} update={update} />}
        {step === 2 && <AcademicInfoStep form={form} errors={errors} update={update} />}
        {step === 3 && (
          <VerificationStep
            form={form}
            errors={errors}
            update={update}
            fileInputRef={fileInputRef}
            handleFileChange={handleFileChange}
          />
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-3 rounded-2xl border border-border text-foreground font-semibold"
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 py-3 gradient-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20"
          >
            {step === 3 ? 'Submit Application' : 'Continue'}
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <div className="flex items-center gap-1.5 mt-1">
      <AlertCircle className="w-3 h-3 text-destructive flex-shrink-0" />
      <p className="text-xs text-destructive">{msg}</p>
    </div>
  );
}

function InputField({
  label, value, onChange, type = 'text', placeholder, error, required,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; error?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full h-11 px-4 rounded-xl border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all',
          error ? 'border-destructive focus:ring-destructive/30' : 'border-input focus:ring-primary/30'
        )}
      />
      <FieldError msg={error} />
    </div>
  );
}

function PersonalInfoStep({ form, errors, update }: { form: FormData; errors: Errors; update: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-4 page-enter">
      <h2 className="font-bold text-base text-foreground mb-2">Personal Information</h2>
      <InputField label="Full Name" value={form.fullName} onChange={(v) => update('fullName', v)} placeholder="Enter your full name" error={errors.fullName} required />
      <InputField label="Date of Birth" type="date" value={form.dateOfBirth} onChange={(v) => { update('dateOfBirth', v); if (v) { const age = Math.floor((Date.now() - new Date(v).getTime()) / (365.25 * 24 * 60 * 60 * 1000)); update('age', String(age)); } }} error={errors.dateOfBirth} required />
      {form.age && <p className="text-xs text-muted-foreground -mt-2">Age: {form.age} years</p>}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Gender <span className="text-destructive">*</span></label>
        <div className="flex gap-3">
          {['Male', 'Female', 'Other'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => update('gender', g)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all',
                form.gender === g
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background border-input text-foreground'
              )}
            >
              {g}
            </button>
          ))}
        </div>
        <FieldError msg={errors.gender} />
      </div>
      <InputField label="Mobile Number" type="tel" value={form.mobile} onChange={(v) => update('mobile', v)} placeholder="10-digit mobile number" error={errors.mobile} required />
      <InputField label="Email Address" type="email" value={form.email} onChange={(v) => update('email', v)} placeholder="your@email.com" error={errors.email} required />
    </div>
  );
}

function AcademicInfoStep({ form, errors, update }: { form: FormData; errors: Errors; update: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-4 page-enter">
      <h2 className="font-bold text-base text-foreground mb-2">Academic Information</h2>
      <InputField label="College / University Name" value={form.collegeName} onChange={(v) => update('collegeName', v)} placeholder="e.g. IIT Delhi" error={errors.collegeName} required />
      <InputField label="Course / Program" value={form.course} onChange={(v) => update('course', v)} placeholder="e.g. B.Tech Computer Science" error={errors.course} required />
      <InputField label="Student Roll Number" value={form.rollNumber} onChange={(v) => update('rollNumber', v)} placeholder="e.g. 2023CS001" error={errors.rollNumber} required />
      <InputField label="Student ID Number" value={form.studentId} onChange={(v) => update('studentId', v)} placeholder="e.g. STU20230001" error={errors.studentId} required />
    </div>
  );
}

function VerificationStep({
  form, errors, update, fileInputRef, handleFileChange,
}: {
  form: FormData; errors: Errors;
  update: (k: keyof FormData, v: VerificationMethod | string | null) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="page-enter">
      <h2 className="font-bold text-base text-foreground mb-2">Verification</h2>
      <p className="text-sm text-muted-foreground mb-4">Choose how you want to verify your student status.</p>

      {/* Method selection */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { id: 'id_card' as const, label: 'Upload College ID', icon: '🪪', desc: 'Upload a photo of your college ID card' },
          { id: 'college_email' as const, label: 'College Email', icon: '📧', desc: 'Verify using your .edu or .ac.in email' },
        ].map(({ id, label, icon, desc }) => (
          <button
            key={id}
            type="button"
            onClick={() => update('verificationMethod', id)}
            className={cn(
              'p-4 rounded-2xl border text-left transition-all',
              form.verificationMethod === id
                ? 'border-primary bg-primary/5'
                : 'border-input bg-background'
            )}
          >
            <div className="text-2xl mb-2">{icon}</div>
            <p className="font-semibold text-sm text-foreground">{label}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{desc}</p>
          </button>
        ))}
      </div>
      <FieldError msg={errors.verificationMethod} />

      {/* ID Card Upload */}
      {form.verificationMethod === 'id_card' && (
        <div>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} capture="environment" />
          {form.idCardPreview ? (
            <div className="relative rounded-2xl overflow-hidden border border-border">
              <img src={form.idCardPreview} alt="ID Preview" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button onClick={() => fileInputRef.current?.click()} className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> Replace
                </button>
                <button onClick={() => update('idCardFile', null as never)} className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                  <X className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                'border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-all',
                errors.idCardFile ? 'border-destructive bg-destructive/5' : 'border-border hover:border-primary hover:bg-primary/5'
              )}
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                <Upload className="w-7 h-7 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm text-foreground">Drag & drop or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">JPG, PNG or HEIC · Max 5MB</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-4 py-2 rounded-full">
                  <Upload className="w-3.5 h-3.5" /> Browse File
                </button>
                <button type="button" className="flex items-center gap-1.5 bg-muted text-muted-foreground text-xs font-semibold px-4 py-2 rounded-full">
                  <Camera className="w-3.5 h-3.5" /> Camera
                </button>
              </div>
            </div>
          )}
          <FieldError msg={errors.idCardFile} />
        </div>
      )}

      {/* College Email */}
      {form.verificationMethod === 'college_email' && (
        <InputField
          label="College Email Address"
          type="email"
          value={form.collegeEmail}
          onChange={(v) => update('collegeEmail', v)}
          placeholder="yourname@college.edu"
          error={errors.collegeEmail}
          required
        />
      )}
    </div>
  );
}
