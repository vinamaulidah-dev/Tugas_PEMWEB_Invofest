import { useForm } from "react-hook-form";
import Input from "../../../component/ui/Input";
import Button from "../../../component/ui/Button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

type FormData = {
  name: string;
  category: string;
  date: string;
};

const schema = z.object({
  name: z.string().min(3, "Nama event harus di isi"),
  category: z.string().min(3, "Nama category harus di isi"),
  date: z.string().min(3, "Tanggal event harus di isi"),
});

export default function EventCreate() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#7B1D3F]">
            Tambah Event
          </h1>

          <p className="text-gray-500 mt-2">
            Tambahkan event baru ke dalam sistem
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <Input
              label="Nama Event"
              name="name"
              placeholder="Masukkan nama event"
              register={register}
              error={errors.name?.message}
            />

            <Input
              label="Kategori"
              name="category"
              placeholder="Masukkan kategori event"
              register={register}
              error={errors.category?.message}
            />

            <Input
              label="Tanggal Event"
              name="date"
              placeholder="Masukkan tanggal event"
              register={register}
              error={errors.date?.message}
            />

            {/* BUTTON */}
            <div className="pt-4">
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