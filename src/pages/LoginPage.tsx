import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import logo from "@/assets/vite.svg";
import { Button } from "@/components/ui/button";
import {
 Field,
 FieldError,
 FieldGroup,
 FieldLabel,
 FieldSet,
} from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store";
import { useNavigate } from "@tanstack/react-router";


const formSchema = z.object({
 email: z.string().min(1, { message: "Email is required" }).email({
   message: "Please enter a valid email address",
 }),
 password: z.string().min(1, { message: "Password is required" }),
});


export function LoginPage() {
 const { setUser } = useAuthStore();


 const form = useForm<z.infer<typeof formSchema>>({
   resolver: zodResolver(formSchema),
   defaultValues: {
     email: "",
     password: "",
   },
 });


 const navigate = useNavigate({ from: "/login" });


 function onSubmit(data: z.infer<typeof formSchema>) {
   setUser({
     id: 1,
     firstName: "John",
     lastName: "Doe",
     email: "johndoe@yopmail.com",
     role: "admin",
   });
   navigate({
     to: "/dashboard",
     search: { email: data.email, password: data.password },
   });
 }


 return (
   <div className="flex items-center justify-center min-h-screen">
   <FieldSet className=" w-full sm:max-w-md flex flex-col gap-6">
   <FieldGroup className="flex flex-col items-center justify-center gap-2">
   <img src={logo} alt="Logo" className="h-10 w-auto" />
   <div className="text-xl ">Welcome to KidsFirst</div>
       <div className="text-sm text-gray-500">
         To get started, please sign in.
       </div>
</FieldGroup>
     <FieldGroup>
       <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
         <FieldGroup>
           <Controller
             name="email"
             control={form.control}
             render={({ field, fieldState }) => (
               <Field data-invalid={fieldState.invalid}>
                 <FieldLabel htmlFor="email">Email</FieldLabel>
                 <Input
                   {...field}
                   id="email"
                   type="email"
                   className="rounded-sm"
                   aria-invalid={fieldState.invalid}
                   placeholder="Enter email..."
                   autoComplete="off"
                 />
                 {fieldState.invalid && (
                   <FieldError errors={[fieldState.error]} />
                   )}
                   </Field>
                     )}
                     />
          
          
                     <Controller
                       name="password"
                       control={form.control}
                       render={({ field, fieldState }) => (
                         <Field data-invalid={fieldState.invalid}>
                           <FieldLabel htmlFor="password">Password</FieldLabel>
                           <Input
                             {...field}
                             id="password"
                             type="password"
                             className="rounded-sm"
                             aria-invalid={fieldState.invalid}
                             placeholder="Enter password"
                             autoComplete="off"
                           />
                           {fieldState.invalid && (
                             <FieldError errors={[fieldState.error]} />
                           )}
                         </Field>
                       )}
                     />
                   </FieldGroup>
                 </form>
               </FieldGroup>
               <FieldGroup className="flex flex-col gap-4">
           <Field orientation="horizontal" className="flex justify-between">
             <Checkbox id="terms" className="border-black" />
             <FieldLabel
                     htmlFor="terms"
                     className="text-sm font-normal"
                   >
                   Remember me
                   </FieldLabel>
            <Button variant="link" className="text-blue-600 hover:text-blue-800 p-0">Forgot password?</Button>
           </Field>
  {/* <Button type="button" variant="outline" onClick={() => form.reset()}>
     Reset
   </Button> */}
   <Button type="submit" className="w-full rounded-sm" form="form-rhf-demo">
     Log in
   </Button>
</FieldGroup>
   </FieldSet>
   </div>
 );
}
          