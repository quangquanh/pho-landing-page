"use client";

import { useEffect } from "react";
import {
  ClientApiError,
  createPuppetBooking,
  createReservation,
  getReservationAvailability,
  type PuppetBookingInput,
  type ReservationInput,
} from "@/src/client/api";
import { showToast } from "./toast";

type FormState = "init" | "submitting" | "sent" | "invalid" | "failed";

function formValue(form: HTMLFormElement, name: string) {
  return String(new FormData(form).get(name) ?? "").trim();
}

function normalizeTime(value: string) {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[h.]/g, ":");
  const match = normalized.match(/^(\d{1,2})(?::(\d{1,2}))?$/);
  if (!match) return null;

  const hour = Number(match[1]);
  const minute = Number(match[2] ?? "0");
  if (hour > 23 || minute > 59) return null;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function reservationFromForm(form: HTMLFormElement): ReservationInput {
  const fullName = formValue(form, "full_name");
  const phone = formValue(form, "phone_number");
  const branch = formValue(form, "branch");
  const guestCount = Number.parseInt(formValue(form, "person_num"), 10);
  const reservationDate = formValue(form, "date_info");
  const reservationTime = normalizeTime(formValue(form, "time_info"));

  if (fullName.length < 2) throw new Error("Vui lòng nhập họ và tên.");
  if (phone.length < 8) throw new Error("Vui lòng nhập số điện thoại hợp lệ.");
  if (!branch) throw new Error("Vui lòng chọn chi nhánh.");
  if (!Number.isInteger(guestCount) || guestCount < 1) {
    throw new Error("Vui lòng chọn số lượng khách.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reservationDate)) {
    throw new Error("Vui lòng chọn ngày đặt bàn.");
  }
  if (!reservationTime) {
    throw new Error("Thời gian phải có dạng 18:30 hoặc 18h30.");
  }

  return {
    fullName,
    phone,
    branch,
    guestCount,
    reservationDate,
    reservationTime,
    note: formValue(form, "note"),
  };
}

function puppetBookingFromForm(form: HTMLFormElement): PuppetBookingInput {
  const fullName = formValue(form, "name_customer");
  const phone = formValue(form, "phone_number");
  const branch = formValue(form, "branch");
  const guestCount = Number.parseInt(formValue(form, "person_num"), 10);
  const visitDate = formValue(form, "date_info");

  if (fullName.length < 2) throw new Error("Vui lòng nhập họ và tên.");
  if (phone.length < 8) throw new Error("Vui lòng nhập số điện thoại hợp lệ.");
  if (!branch) throw new Error("Vui lòng chọn chi nhánh.");
  if (!Number.isInteger(guestCount) || guestCount < 1) {
    throw new Error("Vui lòng chọn số lượng khách.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate)) {
    throw new Error("Vui lòng chọn ngày xem múa rối.");
  }

  return { fullName, phone, branch, guestCount, visitDate };
}

function setFormState(form: HTMLFormElement, state: FormState, message = "") {
  form.classList.remove("init", "submitting", "sent", "invalid", "failed");
  form.classList.add(state);
  form.dataset.status = state;

  const submit = form.querySelector<HTMLInputElement>('input[type="submit"]');
  if (submit) {
    submit.disabled = state === "submitting";
    if (!submit.dataset.originalValue) submit.dataset.originalValue = submit.value;
    submit.value =
      state === "submitting" ? "Đang gửi..." : submit.dataset.originalValue || "Đặt bàn";
  }

  const output = form.querySelector<HTMLElement>(".wpcf7-response-output");
  if (output) {
    output.textContent = message;
    output.setAttribute("aria-hidden", message ? "false" : "true");
  }
}

export function useReservationForms() {
  useEffect(() => {
    const forms = Array.from(
      document.querySelectorAll<HTMLFormElement>("form.wpcf7-form"),
    );
    const cleanup: Array<() => void> = [];
    const localToday = new Date();
    const minimumDate = [
      localToday.getFullYear(),
      String(localToday.getMonth() + 1).padStart(2, "0"),
      String(localToday.getDate()).padStart(2, "0"),
    ].join("-");

    forms.forEach((form) => {
      const dateInput = form.querySelector<HTMLInputElement>('input[name="date_info"]');
      if (dateInput) dateInput.min = minimumDate;

      const isTableReservation = Boolean(
        form.querySelector<HTMLInputElement>('input[name="full_name"]'),
      );

      if (isTableReservation) {
        const branchSelect = form.querySelector<HTMLSelectElement>('select[name="branch"]');
        const timeInput = form.querySelector<HTMLInputElement>('input[name="time_info"]');
        const listId = `reservation-slots-${cleanup.length}`;
        const slotList = document.createElement("datalist");
        slotList.id = listId;
        form.append(slotList);
        if (timeInput) timeInput.setAttribute("list", listId);

        const updateSlots = async () => {
          if (!branchSelect?.value || !dateInput?.value || !timeInput) return;
          try {
            const { data } = await getReservationAvailability(
              branchSelect.value,
              dateInput.value,
            );
            slotList.replaceChildren(
              ...data.slots
                .filter((slot) => slot.remaining > 0)
                .map((slot) => {
                  const option = document.createElement("option");
                  option.value = slot.time;
                  option.label = `Còn ${slot.remaining} chỗ`;
                  return option;
                }),
            );
            timeInput.placeholder = `${data.branch.openingTime} – ${data.branch.closingTime}`;
          } catch {
            slotList.replaceChildren();
          }
        };
        branchSelect?.addEventListener("change", updateSlots);
        dateInput?.addEventListener("change", updateSlots);
        cleanup.push(() => {
          branchSelect?.removeEventListener("change", updateSlots);
          dateInput?.removeEventListener("change", updateSlots);
          slotList.remove();
        });
      }

      const submit = async (event: SubmitEvent) => {
        event.preventDefault();

        try {
          setFormState(form, "submitting");
          const result = isTableReservation
            ? await createReservation(reservationFromForm(form))
            : await createPuppetBooking(puppetBookingFromForm(form));
          setFormState(
            form,
            "sent",
            `${isTableReservation ? "Đặt bàn" : "Đăng ký múa rối"} thành công. Mã yêu cầu của bạn là #${result.data.id}.`,
          );
          form.reset();
          showToast(
            isTableReservation
              ? "Đã gửi yêu cầu đặt bàn thành công."
              : "Đã gửi đăng ký xem múa rối thành công.",
          );
        } catch (error) {
          const isValidationError =
            error instanceof Error && !(error instanceof ClientApiError);
          const message =
            error instanceof Error ? error.message : "Không thể gửi yêu cầu đặt bàn.";
          setFormState(form, isValidationError ? "invalid" : "failed", message);
          showToast(message);
        }
      };

      form.addEventListener("submit", submit);
      cleanup.push(() => form.removeEventListener("submit", submit));
    });

    return () => cleanup.forEach((removeListener) => removeListener());
  }, []);
}
