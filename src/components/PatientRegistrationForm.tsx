import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";

const patientSchema = z.object({
  nombre: z.string().trim().min(1, { message: "El nombre es requerido" }).max(100),
  apellidos: z.string().trim().min(1, { message: "Los apellidos son requeridos" }).max(100),
  documento: z.string().trim().min(1, { message: "El documento es requerido" }).max(50),
  edad: z.string().trim().min(1, { message: "La edad es requerida" }),
  ciudad: z.string().trim().min(1, { message: "La ciudad es requerida" }).max(100),
  diagnostico: z.string().trim().min(1, { message: "El diagnóstico es requerido" }).max(500),
  antecedentes: z.string().trim().max(1000).optional(),
});

type PatientFormValues = z.infer<typeof patientSchema>;

export const PatientRegistrationForm = () => {
  const form = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      nombre: "",
      apellidos: "",
      documento: "",
      edad: "",
      ciudad: "",
      diagnostico: "",
      antecedentes: "",
    },
  });

  const onSubmit = (data: PatientFormValues) => {
    console.log("Paciente registrado:", data);
    toast.success("Paciente registrado exitosamente", {
      description: `${data.nombre} ${data.apellidos} ha sido registrado en el sistema.`,
    });
    form.reset();
  };

  return (
    <Card className="w-full max-w-3xl mx-auto p-8 shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Registrar Nuevo Paciente</h2>
        <p className="text-muted-foreground">Complete los datos del paciente para su registro clínico</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground font-medium">
                    Nombre <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Juan" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="apellidos"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground font-medium">
                    Apellidos <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Pérez García" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="documento"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground font-medium">
                    Documento <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: 12345678" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="edad"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground font-medium">
                    Edad <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ej: 35" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="ciudad"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground font-medium">
                  Ciudad <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Ej: Bogotá" {...field} className="bg-background" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="diagnostico"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground font-medium">
                  Diagnóstico <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describa el diagnóstico del paciente"
                    className="min-h-[100px] resize-none bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="antecedentes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground font-medium">Antecedentes</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Antecedentes médicos relevantes (opcional)"
                    className="min-h-[100px] resize-none bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => form.reset()}
            >
              Limpiar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Registrar Paciente
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
};
