import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, AlertTriangle, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

interface KYCVerificationProps {
  onComplete: () => void;
  onCancel: () => void;
}

const KYCVerification: React.FC<KYCVerificationProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    nationality: '',
    address: '',
    idType: 'passport',
    idNumber: '',
    phoneNumber: '',
  });
  const [idFrontFile, setIdFrontFile] = useState<File | null>(null);
  const [idBackFile, setIdBackFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'back' | 'selfie') => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid image file (JPEG, PNG)');
      return;
    }

    if (file.size > maxSize) {
      toast.error('File size should be less than 5MB');
      return;
    }

    switch (type) {
      case 'front':
        setIdFrontFile(file);
        break;
      case 'back':
        setIdBackFile(file);
        break;
      case 'selfie':
        setSelfieFile(file);
        break;
    }
  };

  const validateStep1 = () => {
    const errors = [];
    if (!formData.fullName) errors.push('Full name is required');
    if (!formData.dateOfBirth) errors.push('Date of birth is required');
    if (!formData.nationality) errors.push('Nationality is required');
    if (!formData.address) errors.push('Address is required');
    if (!formData.idNumber) errors.push('ID number is required');
    if (!formData.phoneNumber) errors.push('Phone number is required');

    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!idFrontFile || !idBackFile) {
      toast.error('Please upload both sides of your ID document');
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (!selfieFile) {
      toast.error('Please upload a selfie photo');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    switch (step) {
      case 1:
        if (validateStep1()) setStep(2);
        break;
      case 2:
        if (validateStep2()) setStep(3);
        break;
      case 3:
        if (validateStep3()) handleSubmit();
        break;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('KYC verification submitted successfully');
      onComplete();
    } catch (error) {
      toast.error('Failed to submit KYC verification');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white flex items-center">
            <Shield className="w-6 h-6 text-primary-600 mr-2" />
            KYC Verification
          </h2>
          <button
            onClick={onCancel}
            className="text-secondary-500 hover:text-secondary-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            ×
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center ${s <= step ? 'text-primary-600' : 'text-gray-300 dark:text-gray-600'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  s < step ? 'bg-primary-600 border-primary-600 text-white' :
                  s === step ? 'border-primary-600 text-primary-600' :
                  'border-gray-300 dark:border-gray-600'
                }`}>
                  {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                <span className="ml-2 text-sm font-medium">
                  {s === 1 ? 'Personal Info' : s === 2 ? 'ID Document' : 'Selfie'}
                </span>
              </div>
              {s < 3 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  s < step ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="label">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="dateOfBirth" className="label">Date of Birth</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="input"
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div>
              <label htmlFor="nationality" className="label">Nationality</label>
              <input
                type="text"
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                className="input"
                placeholder="Your nationality"
              />
            </div>

            <div>
              <label htmlFor="address" className="label">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="input"
                placeholder="Your current address"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="idType" className="label">ID Document Type</label>
                <select
                  id="idType"
                  name="idType"
                  value={formData.idType}
                  onChange={handleInputChange}
                  className="input"
                >
                  <option value="passport">Passport</option>
                  <option value="national_id">National ID</option>
                  <option value="driving_license">Driving License</option>
                </select>
              </div>
              <div>
                <label htmlFor="idNumber" className="label">ID Number</label>
                <input
                  type="text"
                  id="idNumber"
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Document number"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phoneNumber" className="label">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="input"
                placeholder="+1234567890"
              />
            </div>
          </div>
        )}

        {/* Step 2: ID Document Upload */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="p-4 bg-warning-50 dark:bg-warning-500/10 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-warning-500 mt-0.5 mr-2" />
                <div>
                  <h4 className="text-sm font-medium text-warning-700 dark:text-warning-400">
                    Important Instructions
                  </h4>
                  <ul className="mt-2 text-sm text-warning-600 dark:text-warning-400 list-disc list-inside space-y-1">
                    <li>Ensure your document is valid and not expired</li>
                    <li>Make sure the image is clear and all text is readable</li>
                    <li>All four corners of the document should be visible</li>
                    <li>Maximum file size: 5MB</li>
                    <li>Accepted formats: JPG, PNG</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Front Side */}
              <div>
                <label className="label">Front Side</label>
                <div className={`border-2 border-dashed rounded-lg p-4 text-center ${
                  idFrontFile ? 'border-primary-500' : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {idFrontFile ? (
                    <div className="space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-primary-500 mx-auto" />
                      <p className="text-sm text-secondary-600 dark:text-gray-400">
                        {idFrontFile.name}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-secondary-400 dark:text-gray-500 mx-auto" />
                      <p className="text-sm text-secondary-600 dark:text-gray-400">
                        Click or drag to upload front side
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'front')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Back Side */}
              <div>
                <label className="label">Back Side</label>
                <div className={`border-2 border-dashed rounded-lg p-4 text-center ${
                  idBackFile ? 'border-primary-500' : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {idBackFile ? (
                    <div className="space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-primary-500 mx-auto" />
                      <p className="text-sm text-secondary-600 dark:text-gray-400">
                        {idBackFile.name}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-secondary-400 dark:text-gray-500 mx-auto" />
                      <p className="text-sm text-secondary-600 dark:text-gray-400">
                        Click or drag to upload back side
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'back')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Selfie Upload */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="p-4 bg-warning-50 dark:bg-warning-500/10 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-warning-500 mt-0.5 mr-2" />
                <div>
                  <h4 className="text-sm font-medium text-warning-700 dark:text-warning-400">
                    Selfie Requirements
                  </h4>
                  <ul className="mt-2 text-sm text-warning-600 dark:text-warning-400 list-disc list-inside space-y-1">
                    <li>Face should be clearly visible</li>
                    <li>No sunglasses or head covering</li>
                    <li>Neutral expression, looking straight at camera</li>
                    <li>Good lighting conditions</li>
                    <li>Plain background preferred</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <label className="label">Selfie Photo</label>
              <div className={`border-2 border-dashed rounded-lg p-8 text-center ${
                selfieFile ? 'border-primary-500' : 'border-gray-300 dark:border-gray-600'
              }`}>
                {selfieFile ? (
                  <div className="space-y-2">
                    <CheckCircle2 className="w-12 h-12 text-primary-500 mx-auto" />
                    <p className="text-sm text-secondary-600 dark:text-gray-400">
                      {selfieFile.name}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Camera className="w-12 h-12 text-secondary-400 dark:text-gray-500 mx-auto" />
                    <div>
                      <p className="text-secondary-900 dark:text-white font-medium">
                        Upload Selfie Photo
                      </p>
                      <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                        Click or drag to upload your selfie
                      </p>
                    </div>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'selfie')}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={step === 1 ? onCancel : () => setStep(step - 1)}
            className="btn btn-secondary"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={loading}
            className="btn btn-primary min-w-[100px]"
          >
            {loading ? (
              <div className="flex items-center">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing
              </div>
            ) : step === 3 ? 'Submit' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KYCVerification;