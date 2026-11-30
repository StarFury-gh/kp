import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Как оформить заказ?",
    answer:
      "Выберите нужные комплектующие, добавьте их в корзину и перейдите к оформлению. Укажите адрес доставки и выберите удобный способ оплаты.",
  },
  {
    question: "Какие способы оплаты доступны?",
    answer:
      "Мы принимаем банковские карты (Visa, MasterCard, МИР), оплату через СБП, а также наличные при получении.",
  },
  {
    question: "Сколько времени занимает доставка?",
    answer:
      "Доставка по Краснодару — 1–2 рабочих дня. По России — от 3 до 7 рабочих дней в зависимости от региона.",
  },
  {
    question: "Можно ли вернуть или обменять товар?",
    answer:
      "Да, вы можете вернуть товар в течение 14 дней с момента получения, если он сохранил товарный вид и оригинальную упаковку.",
  },
  {
    question: "Есть ли гарантия на комплектующие?",
    answer:
      "Да, на все товары предоставляется гарантия от 12 до 36 месяцев в зависимости от производителя и типа комплектующих.",
  },
  {
    question: "Как связаться с поддержкой?",
    answer:
      "Вы можете оставить вопрос через форму ниже на этой странице, написать на support@kp.ru или позвонить по номеру 8 (800) 123-45-67.",
  },
];

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left"
      >
        <span className="text-base font-semibold text-tprimary transition-colors duration-200 hover:text-primary">
          {item.question}
        </span>
        <span
          className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-xl text-tsecondary transition-all duration-200 ${
            isOpen ? "rotate-45 border-primary text-primary" : ""
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-sm leading-relaxed text-tsecondary">{item.answer}</p>
      </div>
    </div>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col items-start gap-4">
        <div className="flex items-center gap-2">
          <div className="h-0.5 w-8 bg-primary" />
          <p className="font-mono text-xs text-tsecondary">FAQ</p>
        </div>
        <h2 className="heading-lg">Частые вопросы</h2>
      </div>

      <div className="w-full max-w-[800px]">
        {faqData.map((item, index) => (
          <FAQAccordionItem
            key={index}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  );
}

export default FAQSection;
