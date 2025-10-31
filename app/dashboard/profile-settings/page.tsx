'use client';
import MainHeader from '@/components/dashboard/MainHeader';
import React, { useState, useRef, useEffect } from 'react'
import { EditProfileIcon, InstaIcon, LinkedInIcon, FacebookIcon, TrackLocationIcon, TrackShareIcon, CallActionIcon, ProfileMailIcon, ProfileCallIcon, ProfileYearIcon, CheckMarkIcon } from '@/assets/icons/icons';
import profileImg from '@/assets/images/profile-2.png';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useUpdateUserMutation, useGetUserQuery } from '@/services/Api';
import { toast } from 'sonner';
import { BASE_URL_IMAGE } from '@/services/ApiEndpoints';
import ProfileSkeleton from '@/components/skeleton/ProfileSkeleton';

const ProfileSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Name is required'),
  title: Yup.string()
    .min(2, 'Title must be at least 2 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  location: Yup.string()
    .min(2, 'Location must be at least 2 characters')
    .max(100, 'Location must be less than 100 characters')
    .required('Location is required'),
  phone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Invalid phone number')
    .required('Phone number is required'),
  experience: Yup.string()
    .min(1, 'Experience is required')
    .max(50, 'Experience must be less than 50 characters')
    .required('Experience is required'),
  about: Yup.string()
    .min(10, 'About must be at least 10 characters')
    .max(500, 'About must be less than 500 characters')
    .required('About is required'),
  skills: Yup.string()
    .min(1, 'At least one skill is required')
    .required('Skills are required'),
  linkedin: Yup.string()
    .url('Invalid LinkedIn URL')
    .required('LinkedIn URL is required'),
  facebook: Yup.string()
    .url('Invalid Facebook URL')
    .required('Facebook URL is required'),
  instagram: Yup.string()
    .url('Invalid Instagram URL')
    .required('Instagram URL is required'),
});

const Page = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const { data: userData, isLoading: isUserLoading, error: userError, refetch } = useGetUserQuery(undefined);

  const user = userData?.data;

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || '',
      title: user?.title || '',
      email: user?.email || '',
      location: user?.location || '',
      phone: user?.phone || '',
      experience: user?.experience || '',
      about: user?.about || '',
      skills: Array.isArray(user?.skills) ? user.skills.join(', ') : (user?.skills || ''),
      linkedin: user?.socialLinks?.linkedin || '',
      facebook: user?.socialLinks?.facebook || '',
      instagram: user?.socialLinks?.instagram || '',
      profileImageFile: null,
    },
    validationSchema: ProfileSchema,
    onSubmit: async (values) => {
      let payload;
      const socialLinks = {
        linkedin: values.linkedin,
        facebook: values.facebook,
        instagram: values.instagram,
      };
      try {
        if (values.profileImageFile) {
          payload = new FormData();
          payload.append('name', values.name);
          payload.append('email', values.email);
          payload.append('title', values.title);
          payload.append('location', values.location);
          payload.append('experience', values.experience);
          payload.append('about', values.about);
          payload.append('skills', values.skills);
          payload.append('socialLinks', JSON.stringify(socialLinks));
          payload.append('profilePicture', values.profileImageFile, 'profile-image.png');
        } else {
          payload = {
            name: values.name,
            email: values.email,
            title: values.title,
            location: values.location,
            experience: values.experience,
            about: values.about,
            skills: values.skills,
            socialLinks,
          };
        }
        await updateUser(payload).unwrap();
        toast.success('Profile updated successfully!');
        setIsEditing(false);
        formik.setFieldValue('profileImageFile', null);
        setSelectedImage(null);
        await refetch();
      } catch (error: any) {
        toast.error(error?.data?.message || 'Failed to update profile');
      }
    },
  });

  const renderFieldError = (error: unknown) => {
    if (typeof error === 'string') {
      return <div className="text-red-500 text-xs mt-1">{error}</div>;
    }
    if (Array.isArray(error) && error.every((e: any) => typeof e === 'string')) {
      return (error as string[]).map((err, i) =>
        <div key={i} className="text-red-500 text-xs mt-1">{err}</div>
      );
    }
    return null;
  };

  const getFieldError = (fieldName: string) =>
    formik.touched[fieldName as keyof typeof formik.touched] &&
    formik.errors[fieldName as keyof typeof formik.errors];

  const getFieldClassName = (fieldName: string) => {
    const hasError = getFieldError(fieldName);
    return `bg-transparent border-b focus:border-primary-500 outline-none flex-1 px-2 py-1 ${hasError ? 'border-red-500' : 'border-gray-300/30'
      }`;
  };

  function getProfileImgSrc() {
    if (selectedImage) return URL.createObjectURL(selectedImage);
    if (user?.profilePicture) return `${BASE_URL_IMAGE}/${user.profilePicture}`;
    if (typeof profileImg === 'string') return profileImg;
    if (profileImg && typeof profileImg === 'object' && 'src' in profileImg) return profileImg.src;
    return 'https://ui-avatars.com/api/?name=User&background=EAEAEA&color=555&size=128';
  }

  useEffect(() => {
    console.log('Current user.profilePicture:', user?.profilePicture);
  }, [user]);

  if (isUserLoading || userError || !userData) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="min-h-screen px-4 py-6">
      <MainHeader
        title="Profile"
        buttonText={isEditing ? "Save Profile" : "Edit Profile"}
        icon={isEditing ? <CheckMarkIcon /> : <EditProfileIcon />}
        onButtonClick={isEditing
          ? formik.handleSubmit
          : () => setIsEditing(true)
        }
      />
      <div className="bg-white border-primary-500 border-t-4 rounded-xl px-6 py-14 flex flex-col md:flex-row items-center md:items-start gap-6 my-6">
        <div className="relative">
          <img
            src={getProfileImgSrc()}
            alt={user?.name || 'Profile'}
            className="w-[6.25rem] h-[6.25rem] rounded-full object-cover border-1 border-gray-300/50"
            onError={e => {
              const target = e.currentTarget;
              // fallback to default imported image or a generic avatar
              target.src = typeof profileImg === 'string'
                ? profileImg
                : (profileImg && typeof profileImg === 'object' && 'src' in profileImg
                  ? profileImg.src
                  : 'https://ui-avatars.com/api/?name=User&background=EAEAEA&color=555&size=128');
            }}
          />
          {isEditing && (
            <div className="absolute bottom-0 right-0">
              <button
                type="button"
                className="bg-primary-500 text-white rounded-full p-2 shadow"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile image"
              >
                <EditProfileIcon />
              </button>
              <input
                ref={fileInputRef}
                id="profileImageFile"
                name="profileImageFile"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0] || null;
                  setSelectedImage(file);
                  formik.setFieldValue('profileImageFile', file);
                }}
              />
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col gap-4">
          {isEditing ? (
            <>
              <input
                id="name"
                name="name"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                className={getFieldClassName('name')}
                placeholder="Name"
              />
              {renderFieldError(formik.errors.name)}
              <input
                id="title"
                name="title"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.title}
                className={getFieldClassName('title')}
                placeholder="Title"
              />
              {renderFieldError(formik.errors.title)}
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="text-[1.25rem] font-medium text-gray-300">{user?.name || 'N/A'}</span>
              </div>
              <span className="text-[1.125rem] text-gray-300/50">{user?.title || 'N/A'}</span>
            </>
          )}
        </div>
        <div className="flex gap-6 mt-4 md:mt-0 md:ml-auto">
          <a href={user?.socialLinks?.linkedin || "#"} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
          </a>
          <a href={user?.socialLinks?.facebook || "#"} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
            <FacebookIcon />
          </a>
          <a href={user?.socialLinks?.instagram || "#"} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <InstaIcon />
          </a>
        </div>
      </div>
      <div className="bg-white border-[#FFB547] border-l-4 rounded-xl p-6 mb-6">
        <h2 className="text-[1.25rem] font-medium text-gray-300 mb-7">Contact Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 text-gray-300/50 text-[1rem] ml-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className={getFieldClassName('email')}
                />
                {renderFieldError(formik.errors.email)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="location">Location</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.location}
                  className={getFieldClassName('location')}
                />
                {renderFieldError(formik.errors.location)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                  className={getFieldClassName('phone')}
                />
                {renderFieldError(formik.errors.phone)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="experience">Experience</label>
                <input
                  id="experience"
                  name="experience"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.experience}
                  className={getFieldClassName('experience')}
                />
                {renderFieldError(formik.errors.experience)}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3"><ProfileMailIcon /> {user?.email || 'N/A'}</div>
              <div className="flex items-center gap-3"><TrackLocationIcon /> {user?.location || 'N/A'}</div>
              <div className="flex items-center gap-4"><ProfileCallIcon /> {user?.phone || 'N/A'}</div>
              <div className="flex items-center gap-3"><ProfileYearIcon /> {user?.experience || 'N/A'}</div>
            </>
          )}
        </div>
      </div>
      <div className="bg-white border-[#FFB547] border-l-4 rounded-xl p-6 mb-6">
        <h2 className="text-[1.25rem] font-medium text-gray-300 mb-4">About</h2>
        {isEditing ? (
          <>
            <textarea
              id="about"
              name="about"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.about}
              className={` flex-1 bg-transparent border focus:border-primary-500 outline-none px-2 py-1 rounded-md resize-none h-24 w-full ${formik.errors.about ? 'border-red-500' : 'border-gray-300/30'
                }`}
            />
            {renderFieldError(formik.errors.about)}
          </>
        ) : (
          <p className="text-[1rem] text-gray-300/50 mt-2 mb-8 ml-4">{user?.about || 'No about info provided.'}</p>
        )}
        <h3 className="text-[1.25rem] font-medium text-gray-300 mb-4">Skills</h3>
        {isEditing ? (
          <>
            <input
              id="skills"
              name="skills"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.skills}
              className={`${getFieldClassName('skills')} w-full`}
              placeholder="Comma separated skills"
            />
            {renderFieldError(formik.errors.skills)}
          </>
        ) : (
          <div className="flex flex-wrap gap-2 mb-4">
            {(user?.skills && Array.isArray(user.skills) ? user.skills : (user?.skills ? user.skills.split(',') : [])).map((skill: string, index: number) => (
              <span key={index} className="bg-[#EAEAEA96] text-gray-300/50 ml-4 rounded-md px-3 py-1 mb-2 text-xs font-normal">
                {skill}
              </span>
            ))}
            {(!user?.skills || (Array.isArray(user.skills) && user.skills.length === 0)) && (
              <span className="ml-4 text-gray-400">No skills listed.</span>
            )}
          </div>
        )}
        <h3 className="text-[1.25rem] font-medium text-gray-300 mt-4 mb-6">Social Links</h3>
        <div className="flex flex-wrap gap-x-56 gap-y-5 text-gray-300/50 text-[1rem] ml-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="linkedin">LinkedIn</label>
                <input
                  id="linkedin"
                  name="linkedin"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.linkedin}
                  className={getFieldClassName('linkedin')}
                />
                {renderFieldError(formik.errors.linkedin)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="facebook">Facebook</label>
                <input
                  id="facebook"
                  name="facebook"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.facebook}
                  className={getFieldClassName('facebook')}
                />
                {renderFieldError(formik.errors.facebook)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="instagram">Instagram</label>
                <input
                  id="instagram"
                  name="instagram"
                  type="text"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.instagram}
                  className={getFieldClassName('instagram')}
                />
                {renderFieldError(formik.errors.instagram)}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <LinkedInIcon />
                <a href={user?.socialLinks?.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300/56 hover:underline">
                  {user?.socialLinks?.linkedin || 'No LinkedIn'}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FacebookIcon />
                <a href={user?.socialLinks?.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300/56 hover:underline">
                  {user?.socialLinks?.facebook || 'No Facebook'}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <InstaIcon />
                <a href={user?.socialLinks?.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300/56 hover:underline">
                  {user?.socialLinks?.instagram || 'No Instagram'}
                </a>
              </div>
            </>
          )}
        </div>
        {/* Cancel button for edit mode */}
        {isEditing && (
          <div className="w-full flex justify-end mt-8">
            <button
              type="button"
              className="border border-primary-500 text-white bg-primary-500 text-[0.75rem] font-semibold px-6 py-3 rounded-md transition"
              onClick={() => {
                setIsEditing(false);
                formik.resetForm();
                setSelectedImage(null);
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;