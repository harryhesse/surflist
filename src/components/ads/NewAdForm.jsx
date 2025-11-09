import DropzoneComponent from "../shared/DropzoneComponent";
import ListboxComponent from "../shared/ListboxComponent";

import { useForm, Controller } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import { EuroIcon } from "lucide-react";

function NewAdForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      price: "",
      condition: "",
      photos: [],
    },
  });

  const onSubmit = (data) => {
    console.log("Form data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="">Fotografías del anuncio</label>
        <Controller
          name="photos"
          control={control}
          render={({ field: { onChange, value } }) => (
            <DropzoneComponent setFiles={onChange} files={value} />
          )}
        />
      </div>
      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input
          {...register("title", { required: "Escribe un título a tu anuncio" })}
          type="text"
          name="title"
          id="title"
          className={errors.title && "is-invalid"}
        />
        {errors.title && (
          <p className="invalid-feedback">{errors.title.message}</p>
        )}
      </div>
      <div className="form-group">
        <label htmlFor="description">Descripción</label>
        <textarea
          {...register("description", {
            required: "Descripción demasiado corta",
          })}
          type="text"
          name="description"
          id="description"
          className={errors.title && "is-invalid"}
        />
        {errors.description && (
          <p className="invalid-feedback">{errors.description.message}</p>
        )}
      </div>
      <div className="form-group">
        <label htmlFor="">Estado del producto</label>
        <Controller
          name="condition"
          control={control}
          rules={{ required: "Campo requerido" }}
          render={({
            field: { onChange, onBlur, value },
            formState: { errors },
          }) => {
            return (
              <ListboxComponent
                onChange={onChange}
                onBlur={onBlur}
                value={value}
                errors={errors}
                ariaLabel={"condition"}
              />
            );
          }}
        />
        {errors.condition && (
          <p className="invalid-feedback">{errors.condition.message}</p>
        )}
      </div>
      <div className="form-group">
        <label htmlFor="price">Precio</label>
        <div className="relative w-fit">
          <input
            {...register("price", { required: "Debes indicar un precio" })}
            className={`${errors.title && "is-invalid"} w-48`}
            type="number"
            inputMode="numeric"
            name="price"
            id="price"
          />
          <div className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-700">
            <EuroIcon />
          </div>
        </div>
        {errors.price && (
          <p className="invalid-feedback">{errors.price.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="inline-flex h-10 cursor-pointer items-center rounded-sm bg-cyan-500 px-4 text-slate-900 transition-colors hover:bg-cyan-600"
      >
        Publicar
      </button>
      <DevTool control={control} />
    </form>
  );
}

export default NewAdForm;
