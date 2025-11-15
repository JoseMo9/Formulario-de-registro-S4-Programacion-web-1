import React, { useState } from "react";

const RegisterForm = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [successMsg, setSuccessMsg] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  const validateField = (name, value) => {
    let error = "";

    if (name === "username") {
      if (!value.trim()) {
        error = "El nombre de usuario es obligatorio.";
      } else if (value.trim().length < 3) {
        error = "Debe tener al menos 3 caracteres.";
      }
    }

    if (name === "email") {
      if (!value.trim()) {
        error = "El correo electrónico es obligatorio.";
      } else if (!emailRegex.test(value)) {
        error = "El correo no tiene un formato válido.";
      }
    }

    if (name === "password") {
      if (!value.trim()) {
        error = "La contraseña es obligatoria.";
      } else if (!passwordRegex.test(value)) {
        error =
          "Mínimo 6 caracteres, con una mayúscula y un número.";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    validateField(name, value);
    setSuccessMsg("");
  };

  const isFormValid =
    form.username &&
    form.email &&
    form.password &&
    !errors.username &&
    !errors.email &&
    !errors.password &&
    emailRegex.test(form.email) &&
    passwordRegex.test(form.password);

  const handleSubmit = (e) => {
    e.preventDefault();

    validateField("username", form.username);
    validateField("email", form.email);
    validateField("password", form.password);

    if (!isFormValid) return;

    console.log("Usuario registrado:", form);

    setSuccessMsg(`¡Registro exitoso! ¡Bienvenido, ${form.username}!`);
    setForm({ username: "", email: "", password: "" });
    setErrors({ username: "", email: "", password: "" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="w-full max-w-md bg-slate-800 rounded-xl shadow-lg p-8 text-slate-100">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Crear cuenta
        </h1>
        <p className="text-sm text-slate-400 mb-6 text-center">
          Regístrate para comenzar a comprar en nuestra tienda.
        </p>

        {successMsg && (
          <div className="mb-4 rounded-lg border border-emerald-500 bg-emerald-100/10 text-emerald-300 px-4 py-3 text-sm">
            {successMsg}
          </div>
        )}

        {!successMsg &&
          (errors.username || errors.email || errors.password) && (
            <div className="mb-4 rounded-lg border border-red-500 bg-red-100/10 text-red-300 px-4 py-3 text-sm">
              Revisa los campos marcados en rojo.
            </div>
          )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm mb-1">
              Nombre de usuario
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 ${
                errors.username ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="Ej: carlos_design"
            />
            {errors.username && (
              <p className="mt-1 text-xs text-red-400">
                {errors.username}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm mb-1">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 ${
                errors.email ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="tucorreo@ejemplo.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm mb-1">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 ${
                errors.password ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="Mínimo 6 caracteres"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-400">
                {errors.password}
              </p>
            )}
            <p className="mt-1 text-[11px] text-slate-400">
              Debe tener al menos 6 caracteres, una mayúscula y un número.
            </p>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
