import { FormControl, FormHelperText, FormLabel, OutlinedInput } from "@mui/material";
import type { HTMLAttributes, HTMLInputTypeAttribute } from "react";
import { Controller, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";

interface FormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>; // kết quả của useForm
  name: Path<T>; // tên ô, phải trùng tên trong schema
  label: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string; // giúp trình duyệt gợi ý điền sẵn
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"]; // kiểu bàn phím trên điện thoại
  hint?: string; // dòng gợi ý dưới ô
  max?: string; // ngày lớn nhất chọn được, chỉ dùng cho type="date"
}

// Một ô nhập gồm nhãn, ô, câu báo lỗi. Trang nào có form cũng dùng lại được.
// Controller là cầu nối: ô của MUI không tự nói chuyện với React Hook Form được.
// <T>: form nào cũng dùng được, TypeScript tự biết name có những tên nào.
export function FormField<T extends FieldValues>(props: FormFieldProps<T>) {
  const { form, name, label, type = "text", autoComplete, inputMode, hint, max } = props;
  const helpId = `${name}-help`;

  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => {
        const message = fieldState.error?.message ?? hint;
        return (
          <FormControl fullWidth error={fieldState.invalid} sx={{ mb: 2.25 }}>
            <FormLabel
              htmlFor={name}
              sx={{
                mb: 0.75,
                fontWeight: 600,
                color: "text.primary",
                "&.Mui-focused, &.Mui-error": { color: "text.primary" },
              }}
            >
              {label}
            </FormLabel>
            <OutlinedInput
              id={name}
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              onBlur={() => {
                field.onBlur();
                // Gõ sai thì báo ngay khi rời ô. Ô còn trống thì thôi, đợi bấm nút mới báo
                if (field.value) form.trigger(name);
              }}
              inputRef={field.ref} // để React Hook Form đưa con trỏ tới ô bị lỗi
              type={type}
              autoComplete={autoComplete}
              inputMode={inputMode}
              aria-describedby={message ? helpId : undefined} // trình đọc màn hình đọc kèm câu báo lỗi
              slotProps={{ input: { max } }}
            />
            {message && <FormHelperText id={helpId}>{message}</FormHelperText>}
          </FormControl>
        );
      }}
    />
  );
}
