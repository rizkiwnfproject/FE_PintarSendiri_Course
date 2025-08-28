import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useLoaderData, useNavigate, useParams } from "react-router"
import { createCourseSchema, updateCourseSchema } from "../../../../utils/zodSchema"
import { useRef, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { createCourse, updateCourse } from "../../../../services/courseService"

const CreateCourse = () => {
    const data = useLoaderData()
    const { id } = useParams()

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm({
        resolver: zodResolver(data.course === null ? createCourseSchema : updateCourseSchema),
        defaultValues: {
            name: data?.course?.name,
            tagline: data?.course?.tagline,
            categoryId: data?.course?.category,
            description: data?.course?.description,
        }
    })

    const [file, setFile] = useState(null)
    const inputFileRef = useRef(null)

    const createMutate = useMutation({
        mutationFn: (data) => createCourse(data)
    })
    const updateMutate = useMutation({
        mutationFn: (data) => updateCourse(data, id)
    })

    const onSubmit = async (values) => {

        try {
            const formData = new FormData()

            formData.append('name', values.name)
            formData.append('thumbnail', file)
            formData.append('tagline', values.tagline)
            formData.append('categoryId', values.categoryId)
            formData.append('description', values.description)

            if (data.course === null) {
                await createMutate.mutateAsync(formData)
            } else {
                await updateMutate.mutateAsync(formData)
            }

            navigate("/manager/courses")

        } catch (error) {
            console.log(error)
        }
    }
console.log(file);

    return (
        <>
            <header className="flex items-center justify-between gap-[30px]">
                <div>
                    <h1 className="font-extrabold text-[28px] leading-[42px]">New Course</h1>
                    <p className="text-[#838C9D] mt-[1]">Create new future for company</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link to="#" className="w-fit rounded-full border border-[#060A23] p-[14px_20px] font-semibold text-nowrap">
                        Import from BWA
                    </Link>
                </div>
            </header>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-[550px] rounded-[30px] p-[30px] gap-[30px] bg-[#F8FAFB]">
                <div className="flex flex-col gap-[10px]">
                    <label htmlFor="title" className="font-semibold">Course Name</label>
                    <div className="flex items-center w-full rounded-full border border-[#CFDBEF] gap-3 px-5 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#662FFF]">
                        <img src="/assets/images/icons/note-favorite-black.svg" className="w-6 h-6" alt="icon" />
                        <input type="text" name="title" id="title" className="appearance-none outline-none w-full py-3 font-semibold placeholder:font-normal placeholder:text-[#838C9D] !bg-transparent" placeholder="Write better name for your course" {...register('name')} />
                    </div>
                    {errors.name?.message && <span className="error-message text-[#FF435A]">{errors.name?.message}</span>}
                </div>
                <div className="relative flex flex-col gap-[10px]">
                    <label htmlFor="thumbnail" className="font-semibold">Add a Thumbnail</label>
                    <div id="thumbnail-preview-container" className="relative flex shrink-0 w-full h-[200px] rounded-[20px] border border-[#CFDBEF] overflow-hidden">
                        <button onClick={() => inputFileRef?.current?.click()} type="button" id="trigger-input" className="absolute top-0 left-0 w-full h-full flex justify-center items-center gap-3 z-0" >
                            <img src="/assets/images/icons/gallery-add-black.svg" className={`w-6 h-6 ${file !== null ? "hidden" : "block"}`} alt="icon" />
                            <span className={`text-[#838C9D] ${file !== null ? "hidden" : "block"}`}>Add an attachment</span>
                        </button>
                        <img
                            id="thumbnail-preview"
                            src={file !== null ? URL.createObjectURL(file) : ""}
                            className={`w-full h-full object-cover ${file !== null ? "block" : "hidden"}`}
                            alt="thumbnail"
                        />
                        <button type="button" id="delete-preview" className="absolute right-[10px] bottom-[10px] w-12 h-12 rounded-full z-10 hidden">
                            <img src="/assets/images/icons/delete.svg" alt="delete" />
                        </button>
                    </div>
                    <input
                        ref={inputFileRef}
                        type="file"
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                const file = e.target.files[0];
                                setFile(file);
                                setValue('thumbnail', file, { shouldValidate: true });
                            }
                        }}
                        name="thumbnail"
                        id="thumbnail"
                        accept="image/*"
                        className="absolute bottom-0 w-full h-[200px] text-transparent cursor-pointer -z-10"
                    />
                    {errors.thumbnail?.message && <span className="error-message text-[#FF435A]">{errors.thumbnail?.message}</span>}
                </div>
                <div className="flex flex-col gap-[10px]">
                    <label htmlFor="tagline" className="font-semibold">Course Tagline</label>
                    <div className="flex items-center w-full rounded-full border border-[#CFDBEF] gap-3 px-5 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#662FFF]">
                        <img src="/assets/images/icons/bill-black.svg" className="w-6 h-6" alt="icon" />
                        <input type="text" name="tagline" id="tagline" className="appearance-none outline-none w-full py-3 font-semibold placeholder:font-normal placeholder:text-[#838C9D] !bg-transparent" placeholder="Write tagline for better copy" {...register('tagline')} />
                    </div>
                    {errors.tagline?.message && <span className="error-message text-[#FF435A]">{errors.tagline?.message}</span>}

                </div>
                <div className="flex flex-col gap-[10px]">
                    <label htmlFor="category" className="font-semibold">Select Category</label>
                    <div className="flex items-center w-full rounded-full border border-[#CFDBEF] gap-3 px-5 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#662FFF]">
                        <img src="/assets/images/icons/bill-black.svg" className="w-6 h-6" alt="icon" />
                        <select name="category" id="category" className="appearance-none outline-none w-full py-3 px-2 -mx-2 font-semibold placeholder:font-normal placeholder:text-[#838C9D] !bg-transparent" {...register('categoryId')}>
                            <option value="" hidden>Choose one category</option>
                            {data?.categories?.data?.map((item) => (
                                <option key={item._id} value={item._id} >{item.name}</option>
                            ))}
                        </select>
                        <img src="/assets/images/icons/arrow-down.svg" className="w-6 h-6" alt="icon" />
                    </div>
                    {errors.categoryId?.message && <span className="error-message text-[#FF435A]">{errors.categoryId?.message}</span>}
                </div>
                <div className="flex flex-col gap-[10px]">
                    <label htmlFor="desc" className="font-semibold">Description</label>
                    <div className="flex w-full rounded-[20px] border border-[#CFDBEF] gap-3 p-5  transition-all duration-300 focus-within:ring-2 focus-within:ring-[#662FFF] ring-2">
                        <img src="/assets/images/icons/note-black.png" className="w-6 h-6" alt="icon" />
                        <textarea name="desc" id="desc" rows="5" className="appearance-none outline-none w-full font-semibold placeholder:font-normal placeholder:text-[#838C9D] !bg-transparent" placeholder="Explain what this course about" {...register('description')}></textarea>
                    </div>

                </div>
                {errors.name?.message && <span className="error-message text-[#FF435A]">{errors.name?.message}</span>}
                <div className="flex items-center gap-[14px]">
                    <button type="button" className="w-full rounded-full border border-[#060A23] p-[14px_20px] font-semibold text-nowrap">
                        Save as Draft
                    </button>
                    <button type="submit" disabled={data?.course === null ? createMutate.isLoading : updateMutate.isLoading} className="w-full rounded-full p-[14px_20px] font-semibold text-[#FFFFFF] bg-[#662FFF] text-nowrap">
                        {data?.course === null ? "Create Now" : "Update Now"}
                    </button>
                </div>
            </form>
        </>
    )
}

export default CreateCourse