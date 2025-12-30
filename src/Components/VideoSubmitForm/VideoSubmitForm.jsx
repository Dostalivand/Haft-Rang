import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useFormik } from "formik";
import { FaTrashAlt } from "react-icons/fa";
import { GrCloudUpload } from "react-icons/gr";
import SectionHeader from '../SectionHeader/SectionHeader';
import { SiGoogleforms } from "react-icons/si";

export default function VideoSubmitForm() {
    const [validated, setValidated] = useState(false);
    const [addNewFirstName, setAddNewFirstName] = useState('');
    const [addNewVideoSubject, setAddNewVideoSubject] = useState('');
    const [addNewUserEmail, setAddNewUserEmail] = useState('');
    const [addNewVideoDescription, setAddNewVideoDescription] = useState('');
    const [addNewUserVideo, setAddNewUserVideo] = useState('no video');
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState(false);

    // Initializes formik form with validation and submit handling
    const form = useFormik({
        initialValues: { name: "", subject: "", email: "", description: "" },
        onSubmit: (values, { setSubmitting, resetForm }) => {
            console.log("Form Inputs Data =>", values);
            setTimeout(() => {
                setSubmitting(false);
                resetForm();
            }, 50);
        },
        validate: (values) => {
            const errors = {};
            if (!values.name) errors.name = "نام و نام خانوادگی خود را وارد کنید.";
            else if (values.name.length < 4) errors.name = "طول نام و نام خانوادگی حداقل باید ۴ کاراکتر باشد";
            if (!values.subject) errors.subject = "موضوع ویدیو خود را وارد کنید.";
            if (!values.email) errors.email = "وارد کردن ایمیل اجباری می باشد.";
            else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email))
                errors.email = "ایمیل وارد شده معتبر نیست. حتما باید شامل @ باشد.";
            if (!values.description) errors.description = "توضیحات ویدیو خود را وارد کنید.";
            return errors;
        },
    });

    // Simulates upload progress
    useEffect(() => {
        if (!isUploading) return;

        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    return 100;
                }
                return prev + 4;
            });
        }, 120);

        return () => clearInterval(interval);
    }, [isUploading]);

    // New video data
    const addNewVideo = {
        name: addNewFirstName,
        subject: addNewVideoSubject,
        email: addNewUserEmail,
        description: addNewVideoDescription,
        video: addNewUserVideo === 'no video' ? null : addNewUserVideo,
    };

    // Clears all form inputs
    const emptyInput = () => {
        setAddNewFirstName('');
        setAddNewVideoSubject('');
        setAddNewUserEmail('');
        setAddNewVideoDescription('');
        setAddNewUserVideo('no video');
        setUploadProgress(0);
        setUploadError(false);
        form.resetForm();
    };

    // Validates form and submits video
    const handleFormValidation = () => {
        if (addNewFirstName && addNewVideoSubject && addNewUserEmail && addNewVideoDescription && addNewUserVideo !== 'no video') {
            console.log("Form Inputs Data =>", {
                name: addNewFirstName,
                subject: addNewVideoSubject,
                email: addNewUserEmail,
                description: addNewVideoDescription,
                video: addNewUserVideo === 'no video' ? null : addNewUserVideo,
            });
            clickHandlerAddNewVideo();
            emptyInput();
            setValidated(false);
            setUploadError(false);
            toast.success('🦄 ویدیو شما با موفقیت ارسال شد!');
            console.log("submit is done!");
        } else {
            setValidated(true);
            if (addNewUserVideo === 'no video') {
                setUploadError(true);
            }
        }
    };

    // Handles fetching the IP
    const clickHandlerAddNewVideo = () => {
        fetch(`http://localhost:8000/userVideoUpload`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(addNewVideo)
        }).then(res => res.json())
            .then(data => {
                console.log(data)
            })
    };

    // upload video
    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadError(false);
            setIsUploading(true);
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result.replace('data:', '').replace(/^.+,/, '');
                setAddNewUserVideo(base64String);
            };
            reader.readAsDataURL(file);
        } else {
            setAddNewUserVideo('no video');
        }
    };

    // handle Progress Bar
    const handleRemoveUploadedVideo = () => {
        setAddNewUserVideo('no video');
        setUploadProgress(0);
        setIsUploading(false);
    };


    return (
        <>
            {/* Notification toaster */}
            <Toaster position="top-right" reverseOrder={false} />
            {/* Form section header with icon */}
            <div className="mt-8">
                <SectionHeader
                    title="فرم شرکت در مسابقه"
                    icons={<SiGoogleforms />}
                />
            </div>
            {/* Registration form with validation and video upload */}
            <form noValidate onSubmit={form.handleSubmit}>
                <div className='bg-zinc-800 rounded-2xl p-5 my-5'>
                    {/* Name input field */}
                    <div>
                        <label className="block mb-2.5 text-md font-medium text-heading text-orange-400">نام و نام خانوادگی :</label>
                        <input
                            type="text"
                            className="bg-neutral-secondary-medium border border-gray-500 border-default-medium text-heading text-sm text-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 block w-full px-2.5 py-2 shadow-xs placeholder:text-gray-600"
                            placeholder="نام و نام خانوادگی خود را بنویسید."
                            value={addNewFirstName}
                            onChange={(e) => {
                                setAddNewFirstName(e.target.value);
                                form.setFieldValue("name", e.target.value);
                            }}
                            onBlur={form.handleBlur}
                        />
                        {validated && form.errors.name && form.touched.name && <div className='mt-3 text-rose-600'>{form.errors.name}</div>}
                    </div>
                    {/* Video subject input field */}
                    <div>
                        <label className="block my-2.5 text-md font-medium text-heading text-orange-400">موضوع ویدیو ارسالی :</label>
                        <input
                            type="text"
                            className="bg-neutral-secondary-medium border border-gray-500 border-default-medium text-heading text-sm text-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-600"
                            placeholder="موضوع ویدیو را بنویسید."
                            value={addNewVideoSubject}
                            onChange={(e) => {
                                setAddNewVideoSubject(e.target.value);
                                form.setFieldValue("subject", e.target.value);
                            }}
                            onBlur={form.handleBlur}
                        />
                        {validated && form.errors.subject && form.touched.subject && <div className='mt-3 text-rose-600'>{form.errors.subject}</div>}
                    </div>
                    {/* Email input field */}
                    <div>
                        <label className="block my-2.5 text-md font-medium text-heading text-orange-400">ایمیل :</label>
                        <input
                            type="text"
                            className="bg-neutral-secondary-medium border border-gray-500 border-default-medium text-heading text-sm text-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-600"
                            placeholder="آدرس ایمیل خود را وارد کنید."
                            value={addNewUserEmail}
                            onChange={(e) => {
                                setAddNewUserEmail(e.target.value);
                                form.setFieldValue("email", e.target.value);
                            }}
                            onBlur={form.handleBlur}
                        />
                        {validated && form.errors.email && form.touched.email && <div className='mt-3 text-rose-600'>{form.errors.email}</div>}
                    </div>
                    {/* description input field */}
                    <div>
                        <label className="block my-2.5 text-md font-medium text-heading text-orange-400">توضیحات ویدیو :</label>
                        <input
                            type="text"
                            className="bg-neutral-secondary-medium border border-gray-500 border-default-medium text-heading text-sm text-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-600"
                            placeholder="توضیحات ویدیو را کامل یادداشت کنید."
                            value={addNewVideoDescription}
                            onChange={(e) => {
                                setAddNewVideoDescription(e.target.value);
                                form.setFieldValue("description", e.target.value);
                            }}
                            onBlur={form.handleBlur}
                        />
                        {validated && form.errors.description && form.touched.description && <div className='mt-3 text-rose-600'>{form.errors.description}</div>}
                    </div>
                    {/* Video upload */}
                    <div className="flex items-center justify-center w-full mt-3">
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 bg-neutral-secondary-medium border border-dashed border-gray-500 border-default-strong rounded-base cursor-pointer hover:bg-neutral-tertiary-medium">
                            {!isUploading && uploadProgress === 0 && (
                                <div className="flex flex-col items-center justify-center text-body pt-5 pb-6">
                                    <GrCloudUpload className='size-8 mb-4 text-orange-400' />
                                    <p className="mb-2 text-sm">
                                        <span className="Dana-Bold text-gray-200">
                                            جهت ارسال ویدیو اینجا کلیک کنید.
                                        </span>
                                    </p>
                                </div>
                            )}
                            {/* progress bar */}
                            {(isUploading || uploadProgress === 100) && (
                                <div className="w-full px-6">
                                    <div className="flex justify-between mb-2 text-sm">
                                        <span
                                            className={
                                                uploadProgress === 100
                                                    ? 'text-green-500 Dana-Bold'
                                                    : 'text-gray-300'
                                            }
                                        >
                                            {uploadProgress === 100
                                                ? 'آپلود ویدیو تمام شد.'
                                                : 'در حال آپلود ویدیو'}
                                        </span>
                                        <span
                                            className={`flex items-center gap-2 ${uploadProgress === 100
                                                ? 'text-green-500 Dana-Bold'
                                                : 'text-white'
                                                }`}
                                        >
                                            {uploadProgress}%
                                            {uploadProgress === 100 && (
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveUploadedVideo}
                                                    className="text-red-500 hover:text-red-400 transition-colors"
                                                >
                                                    <FaTrashAlt className='text-xl cursor-pointer' />
                                                </button>
                                            )}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-3">
                                        <div
                                            className="bg-linear-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                                            style={{ width: `${uploadProgress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                            <input id="dropzone-file" type="file" className="hidden" onChange={handleVideoChange} />
                        </label>
                    </div>
                    {/* Display error if video not uploaded */}
                    {uploadError && addNewUserVideo === 'no video' && (
                        <div className="mt-3 text-rose-600">
                            لطفاً ویدیو خود را آپلود کنید.
                        </div>
                    )}
                    {/* Submit button */}
                    <button type="submit" onClick={handleFormValidation} className="text-white w-full bg-linear-to-r from-purple-500 to-pink-500 hover:bg-linear-to-l  font-medium rounded cursor-pointer transition-colors duration-300 text-xl px-4 py-2.5 text-center leading-5 mt-2">ارسال ویدیو</button>
                </div>
            </form>
        </>
    );
}

