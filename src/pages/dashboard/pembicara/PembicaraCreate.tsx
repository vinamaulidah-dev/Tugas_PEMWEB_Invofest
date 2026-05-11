import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../component/ui/Input";
import Button from "../../../component/ui/Button";

const schema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  job: z.string().min(3, "Pekerjaan minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  bio: z.string().min(5, "Bio minimal 5 karakter"),
});

type FormData = z.infer<typeof schema>;

export default function PembicaraCreate() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Pembicara:", data);
    alert("Pembicara berhasil ditambahkan!");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#7B1D3F]">
            Tambah Pembicara
          </h1>

          <p className="text-gray-500 mt-2">
            Isi data pembicara untuk event
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* NAMA */}
            <Input
              label="Nama Pembicara"
              name="name"
              placeholder="Masukkan nama pembicara"
              register={register}
              error={errors.name?.message}
            />

            {/* JOB */}
            <Input
              label="Job Pembicara"
              name="job"
              placeholder="Masukkan pekerjaan pembicara"
              register={register}
              error={errors.job?.message}
            />

            {/* EMAIL */}
            <Input
              label="Email Pembicara"
              name="email"
              placeholder="Masukkan email pembicara"
              register={register}
              error={errors.email?.message}
            />

            {/* BIO */}
            <Input
              label="Bio Pembicara"
              name="bio"
              placeholder="Masukkan bio pembicara"
              register={register}
              error={errors.bio?.message}
            />

            {/* BUTTON */}
            <div className="pt-2">
              <Button
                title="Simpan"
                variant="primary"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}