import { useState } from "react";

import { Button, Input } from "@/shared/ui";

type FormStatus = "idle" | "submitting" | "success" | "error";

function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Введите ваше имя";
    }

    if (!email.trim()) {
      newErrors.email = "Введите email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Некорректный email";
    }

    if (!message.trim()) {
      newErrors.message = "Введите сообщение";
    } else if (message.trim().length < 10) {
      newErrors.message = "Сообщение слишком короткое";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("submitting");

    // TODO: replace with actual API call
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");

      setTimeout(() => setStatus("idle"), 4000);
    }, 1000);
  };

  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col items-start gap-4">
        <div className="flex items-center gap-2">
          <div className="h-0.5 w-8 bg-primary" />
        </div>
        <h2 className="heading-lg">Оставить вопрос</h2>
        <p className="max-w-[520px] text-sm text-tsecondary">
          Не нашли ответ? Напишите нам, и мы ответим в ближайшее время.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex max-w-[560px] flex-col gap-6"
      >
        {status === "success" && (
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            Спасибо! Ваше сообщение отправлено.
          </div>
        )}

        <Input
          label="Имя"
          placeholder="Иван"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          disabled={status === "submitting"}
        />

        <Input
          label="Email"
          placeholder="ivan@example.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={status === "submitting"}
        />

        <Input
          label="Сообщение"
          placeholder="Опишите ваш вопрос..."
          multiline
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={errors.message}
          disabled={status === "submitting"}
        />

        <Button
          type="submit"
          disabled={status === "submitting"}
          className="self-start"
        >
          {status === "submitting" ? "Отправка..." : "Отправить"}
        </Button>
      </form>
    </section>
  );
}

export default ContactFormSection;
