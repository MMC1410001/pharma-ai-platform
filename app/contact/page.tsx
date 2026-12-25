"use client";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Video } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z, ZodType } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import formSubmit from "@/app/actions/formSubmit"
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { sendEmail } from "../actions/sendEmail";
import {
  MapPin,
  Mail,
  Phone,
  Clock
} from 'lucide-react'


const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  phone: z
    .string()
    .optional()
    .refine(val => !val || (/^\d{10,13}$/.test(val)), {
      message: "Phone number must be 10 to 13 digits",
    }),
  query: z.string().min(10, "Query should be at least 10 characters"),
  team: z.string().min(1, "Please select a team"),
});

type ContactFormSchema = z.infer<typeof contactSchema>

export default function ContactForm() {
  const { toast } = useToast()
  const router = useRouter();
  const onSubmit: SubmitHandler<ContactFormSchema> = async (data) => {
    const res = await formSubmit(data);
    const fullName = [data.firstName, data.lastName].filter(Boolean).join(' ') || 'Valued User';
    const htmlTemplate = `
    <h2>Hello ${fullName},</h2>
     <p>Thank you for contacting us. We have received your message and appreciate your interest in our AI solutions.</p>
     <p>Our team will review your inquiry and get back to you as soon as possible—typically within 24 to 48 hours.
  `;

  const result = {
    email: data.email,
    subject: 'Thank You for Reaching Out to Acmeai',
    html: htmlTemplate,
  };
  //console.log("Submitting object:", result);
  
   try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result),
      });

      const data = await res.json();
      //console.log(data.message);
    } catch (err) {
      console.error(err)
    }
  
    if(res == true) {
      setValue("firstName", "")
      setValue("lastName", "")
      setValue("email", "")
      setValue("phone", "")
      setValue("query", "")
      setValue("team", "")
      toast({
        title: "Success",
        description: "Form submitted",
      })
    } else {
      toast({
        title: "Uh oh!",
        description: "Form submitting failed",
        variant: "destructive"
      })
    }
  };

  const { 
    register,
    handleSubmit,
    formState: { errors },
    setValue
   } = useForm({
    resolver: zodResolver(contactSchema)
   })
  return (
    // <div className="max-w-xl w-full rounded-none md:rounded-2xl p-4 md:p-8 shadow-input bg-white dark:bg-zinc-800/10 border border-gray-100/10">
    //   <h2 className="font-bold text-xl sm:text-4xl text-neutral-800 dark:text-neutral-200">
    //     Contact us
    //   </h2>
    //   <p className="text-neutral-600 text-sm max-w-sm mt-2 dark:text-neutral-300">
    //     Have an inquiry for us? Please select a team you would like to reach and provide our information below.
    //   </p>

    //   <form className="my-8" onSubmit={handleSubmit(onSubmit as any)}>
    //     <div className="mb-4 space-y-2">
    //       <Label className="pb-2">Who are you trying to reach?*</Label>
    //       <Select onValueChange={(e)=> {setValue("team", e)}} >
    //         <SelectTrigger className="w-[300px] mt-0">
    //           <SelectValue placeholder="Select any" />
    //         </SelectTrigger>
    //         <SelectContent className="bg-zinc-900">
    //           <SelectGroup>
    //             <SelectItem value="careers">Careers</SelectItem>
    //             <SelectItem value="partnerships">Partnerships</SelectItem>
    //             <SelectItem value="solutions">Solutions</SelectItem>
    //             <SelectItem value="services">Services</SelectItem>
    //             <SelectItem value="grievences">Grievences</SelectItem>
    //             <SelectItem value="others">Others</SelectItem>
    //           </SelectGroup>
    //         </SelectContent>
    //       </Select>
    //       {
    //         errors.team && typeof errors.team.message === 'string' && (
    //           <p className="text-red-600 text-xs mt-1">{errors.team.message}</p>
    //         )
    //       }
    //     </div>
    //     <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
    //       <LabelInputContainer>
    //         <Label htmlFor="firstname">First name</Label>
    //         <Input id="firstname" placeholder="John" type="text" {...register("firstName")} />
    //         {errors.firstName && typeof errors.firstName.message === 'string' && <p className="text-red-600 text-xs mt-1">{errors.firstName.message}</p>}
    //       </LabelInputContainer>
    //       <LabelInputContainer>
    //         <Label htmlFor="lastname">Last name</Label>
    //         <Input id="lastname" placeholder="Doe" type="text" {...register("lastName")} />
    //         {errors.lastName && typeof errors.lastName.message === 'string' && <p className="text-red-600 text-xs mt-1">{errors.lastName.message}</p>}
    //       </LabelInputContainer>
    //     </div>
    //     <LabelInputContainer className="mb-4">
    //       <Label htmlFor="email">Email Address</Label>
    //       <Input id="email" placeholder="user@example.com" type="email" {...register("email")} />
    //       {errors.email && typeof errors.email.message === 'string' && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
    //     </LabelInputContainer>
    //     <LabelInputContainer className="mb-4">
    //       <Label htmlFor="phone">Phone number</Label>
    //       <Input id="phone" placeholder="Enter Phone number (optional)" type="string" {...register("phone")} />
    //       {errors.phone && typeof errors.phone.message === 'string' && <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>}
    //     </LabelInputContainer>
    //     <Textarea 
    //       className="mb-4"
    //       placeholder="Enter your query..."
    //       {...register("query")}
    //     />
    //       {errors.query && typeof errors.query.message === 'string' && <p className="text-red-600 text-xs mt-1">{errors.query.message}</p>}

    //     <button
    //       className="bg-gradient-to-br relative group/btn from-black dark:from-zinc-900 dark:to-zinc-900 to-neutral-600 block dark:bg-zinc-400/20 w-full text-white rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset]"
    //       type="submit"
    //     >
    //       Submit &rarr;
    //       <BottomGradient />
    //     </button>

    //     {/* <div className="bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent my-8 h-[1px] w-full" />

    //     <button
    //         className=" relative group/btn flex space-x-2 items-center justify-start px-4 w-full text-black rounded-md h-10 font-medium shadow-input bg-gray-50 dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_var(--neutral-800)]"
    //         type="submit"
    //       >
    //         <Video className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
    //         <span className="text-neutral-700 dark:text-neutral-300 text-sm">
    //           Book a Meet with Acmeai
    //         </span>
    //         <BottomGradient theme={"green"}/>
    //       </button> */}
    //   </form>
    // </div>

<div className="min-h-screen flex flex-col-reverse md:flex-row items-start justify-center px-4 pt-15 pb-10 sm:pt-24 bg-white dark:bg-black">
  
  {/* Left Section */}
  <div className="w-full md:w-1/2 max-w-lg p-6 space-y-6 text-neutral-800 dark:text-neutral-100">
    <h2 className="text-3xl font-bold">Let’s connect</h2>
    <p className="text-sm text-neutral-600 dark:text-neutral-300">
      Have any questions or inquiries? Reach out to us using the form, or through the contact information below.
    </p>

    <div className="space-y-4 text-sm">
      <div className="flex items-start gap-3">
        <span><MapPin className="w-5 h-5"/></span>
        <span>P2, C Wing, Kailash Business Park, Park Site Rd, HMPL Surya Nagar, Vikhroli West, Mumbai, Maharashtra 400079</span>
      </div>
      <div className="flex items-center gap-3">
        <span><Mail className="w-5 h-5"/></span>
        <span>user@example.com</span>
      </div>
      <div className="flex items-center gap-3">
        <span><Phone className="w-5 h-5"/></span>
        <span>072087 09761</span>
      </div>
    </div>

    {/* Business Hours */}
    <div className="flex items-center gap-3 text-sm">
      <span><Clock className="w-5 h-5"/></span>
      <span>Monday to Friday<br />9 a.m. - 6 p.m.</span>
    </div>

  </div>

  <div className="w-full md:w-1/2">
       <div className="min-h-screen flex items-start justify-center px-4 pt-20 pb-10 sm:pt-0 bg-white dark:bg-black">
  <div className="w-full max-w-xl rounded-none md:rounded-2xl p-4 md:p-8 shadow-input bg-white dark:bg-zinc-800/10 border border-gray-100 dark:border-zinc-700/40">
    <h2 className="text-center font-bold text-xl sm:text-4xl text-neutral-800 dark:text-neutral-200">
      Contact us
    </h2>
    <p className="text-neutral-600 text-sm max-w-sm mt-2 dark:text-neutral-300">
      Have an inquiry for us? Please select a team you would like to reach and provide our information below.
    </p>

    <form className="my-8 w-full" onSubmit={handleSubmit(onSubmit as any)}>
      {/* Team selection */}
      <div className="mb-4 space-y-2">
        <Label className="pb-2">Who are you trying to reach?*</Label>
        <Select onValueChange={(e) => setValue("team", e)}>
        {/* <Select onValueChange={(e:React.ChangeEvent<HTMLTextAreaElement>) => setValue("team", e)}> */}
          <SelectTrigger className="w-full md:w-[300px]">
            <SelectValue placeholder="Select any" />
          </SelectTrigger>
         <SelectContent className="bg-white text-black dark:bg-zinc-900 dark:text-white border border-gray-200 dark:border-zinc-700">
  <SelectGroup>
    <SelectItem value="careers">Careers</SelectItem>
    <SelectItem value="partnerships">Partnerships</SelectItem>
    <SelectItem value="solutions">Solutions</SelectItem>
    <SelectItem value="services">Services</SelectItem>
    <SelectItem value="grievences">Grievences</SelectItem>
    <SelectItem value="others">Others</SelectItem>
  </SelectGroup>
</SelectContent>

        </Select>
        {errors.team && typeof errors.team.message === "string" && (
          <p className="text-red-600 text-xs mt-1">{errors.team.message}</p>
        )}
      </div>
      {/* Name fields */}
<div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
  <LabelInputContainer>
    <Label htmlFor="firstname">First name</Label>
    <Input id="firstname" placeholder="John" type="text" onInput={(e) => {
    const input = e.target as HTMLInputElement;
    input.value = input.value.replace(/[^a-zA-Z]/g, '');
  }} {...register("firstName")} />
    {typeof errors.firstName?.message === 'string' && (
      <p className="text-red-600 text-xs mt-1">{errors.firstName.message}</p>
    )}
  </LabelInputContainer>

  <LabelInputContainer>
    <Label htmlFor="lastname">Last name</Label>
    <Input id="lastname" placeholder="Doe" type="text"
    onInput={(e) => {
    const input = e.target as HTMLInputElement;
    input.value = input.value.replace(/[^a-zA-Z]/g, '');
  }}
    {...register("lastName")} />
    {typeof errors.lastName?.message === 'string' && (
      <p className="text-red-600 text-xs mt-1">{errors.lastName.message}</p>
    )}
  </LabelInputContainer>
</div>

{/* Email */}
<LabelInputContainer className="mb-4">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" placeholder="user@example.com" type="email" {...register("email")} />
  {typeof errors.email?.message === 'string' && (
    <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
  )}
</LabelInputContainer>


      {/* Name fields
      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
        <LabelInputContainer>
          <Label htmlFor="firstname">First name</Label>
          <Input id="firstname" placeholder="John" type="text" {...register("firstName")} />
          {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName.message}</p>}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="lastname">Last name</Label>
          <Input id="lastname" placeholder="Doe" type="text" {...register("lastName")} />
          {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName.message}</p>}
        </LabelInputContainer>
      </div> */}

      {/* Email
      <LabelInputContainer className="mb-4">
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" placeholder="user@example.com" type="email" {...register("email")} />
        {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
      </LabelInputContainer> */}

     {/* Phone */}
<LabelInputContainer className="mb-4">
  <Label htmlFor="phone">Phone number</Label>
  <Input
    id="phone"
    placeholder="Enter Phone number (optional)"
     type="text"
    inputMode="numeric"
    onInput={(e) => {
    const input = e.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '');
  }}
    {...register("phone")}
  />
  {typeof errors.phone?.message === 'string' && (
    <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>
  )}
</LabelInputContainer>


   {/* Query */}
<LabelInputContainer className="mb-4">
  <Label htmlFor="query">Your Message</Label>
  <Textarea
    id="query"
    maxLength={250}
    placeholder="Enter your query..."
    {...register("query")}
  />
  {typeof errors.query?.message === 'string' && (
    <p className="text-red-600 text-xs mt-1">{errors.query.message}</p>
  )}
</LabelInputContainer>


      {/* Submit button */}
      <button
  className="bg-gradient-to-br relative group/btn 
             from-black to-neutral-600 
             dark:from-gray-700 dark:to-gray-800 
             block w-full text-white rounded-md h-10 font-medium 
             shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] 
             dark:shadow-[0px_1px_0px_0px_var(--gray-800)_inset,0px_-1px_0px_0px_var(--gray-800)_inset]"
  type="submit"
>
  Submit &rarr;
  <BottomGradient />
</button>

    </form>
  </div>
</div>
  </div>
</div>

  );
}

const BottomGradient = ({ theme  = 'cyan' } : { theme?: string }) => {
  return (
    <>
      <span className={cn(`group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-${theme}-500 to-transparent`)} />
      <span className={cn(`group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-indigo-500 to-transparent`)} />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
