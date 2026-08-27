// @vitest-environment jsdom

import React from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  act,
} from "@testing-library/react";
import ContactForm from "./ContactForm";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Harness() {
  const [status, setStatus] = React.useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("loading");

    try {
      const formData = new FormData(event.currentTarget);

      const payload = Object.fromEntries(
        formData.entries()
      );

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <ContactForm
      status={status}
      onSubmit={handleSubmit}
    />
  );
}

function fillValidForm() {
  fireEvent.change(
    screen.getByPlaceholderText("اسمك الكريم"),
    {
      target: {
        value: "عميل",
      },
    }
  );

  fireEvent.change(
    screen.getByPlaceholderText("name@example.com"),
    {
      target: {
        value: "client@example.com",
      },
    }
  );

  fireEvent.change(
    screen.getByPlaceholderText("01000000000"),
    {
      target: {
        value: "01000000000",
      },
    }
  );

  fireEvent.change(
    screen.getByPlaceholderText("ما الذي تريد بناءه؟"),
    {
      target: {
        value: "أريد صفحة هبوط احترافية.",
      },
    }
  );
}

describe("ContactForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading then success after a successful submit", async () => {
    let resolveRequest;

    vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        })
    );

    render(<Harness />);

    fillValidForm();

    fireEvent.submit(
      screen.getByRole("button", {
        name: /إرسال الرسالة/,
      })
    );

    expect(
      screen.getByText("جارٍ الإرسال…")
    ).toBeTruthy();

    await act(async () => {
      resolveRequest(
        new Response(
          JSON.stringify({ success: true }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
      );
    });

    await waitFor(() => {
      expect(
        screen.getByText("تم الإرسال")
      ).toBeTruthy();
    });

    expect(
      screen.getByRole("status")
    ).toBeTruthy();

    expect(
      screen.getByText("تم الإرسال بنجاح")
    ).toBeTruthy();

    expect(
      screen.getByText(
        "وصلت رسالتك إلى البريد، وسأعاود التواصل معك قريبًا."
      )
    ).toBeTruthy();
  });

  it("shows an error state when the API fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(
      new Error("Network error")
    );

    render(<Harness />);

    fillValidForm();

    fireEvent.submit(
      screen.getByRole("button", {
        name: /إرسال الرسالة/,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/تعذر الإرسال الآن/)
      ).toBeTruthy();
    });

    expect(
      screen.getByRole("alert")
    ).toBeTruthy();
  });

  it("shows validation errors for empty fields", async () => {
    render(<Harness />);

    const submitButton = screen.getByRole("button", {
      name: /إرسال الرسالة/,
    });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(
          "الاسم مطلوب (حد أدنى حرفين)"
        )
      ).toBeTruthy();

      expect(
        screen.getByText(
          "البريد الإلكتروني غير صحيح"
        )
      ).toBeTruthy();

      expect(
        screen.getByText(
          "رقم الهاتف غير صحيح (11 رقمًا ويبدأ بـ 0)"
        )
      ).toBeTruthy();

      expect(
        screen.getByText(
          "الرسالة مطلوبة (حد أدنى 10 أحرف)"
        )
      ).toBeTruthy();
    });

    expect(
      globalThis.fetch
    ).not.toHaveBeenCalled();
  });

  it("shows validation error for invalid phone number", async () => {
    render(<Harness />);

    const phoneInput =
      screen.getByPlaceholderText("01000000000");

    fireEvent.change(phoneInput, {
      target: {
        value: "12345",
      },
    });

    fireEvent.blur(phoneInput);

    await waitFor(() => {
      expect(
        screen.getByText(
          "رقم الهاتف غير صحيح (11 رقمًا ويبدأ بـ 0)"
        )
      ).toBeTruthy();
    });
  });

  it("shows validation error for invalid email", async () => {
    render(<Harness />);

    const emailInput =
      screen.getByPlaceholderText("name@example.com");

    fireEvent.change(emailInput, {
      target: {
        value: "invalid-email",
      },
    });

    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(
        screen.getByText(
          "البريد الإلكتروني غير صحيح"
        )
      ).toBeTruthy();
    });
  });

  it("removes validation error when the field becomes valid", async () => {
    render(<Harness />);

    const emailInput =
      screen.getByPlaceholderText("name@example.com");

    fireEvent.change(emailInput, {
      target: {
        value: "invalid-email",
      },
    });

    fireEvent.blur(emailInput);

    expect(
      await screen.findByText(
        "البريد الإلكتروني غير صحيح"
      )
    ).toBeTruthy();

    fireEvent.change(emailInput, {
      target: {
        value: "client@example.com",
      },
    });

    await waitFor(() => {
      expect(
        screen.queryByText(
          "البريد الإلكتروني غير صحيح"
        )
      ).toBeNull();
    });
  });

  it("does not submit when validation fails", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(
          JSON.stringify({ success: true }),
          {
            status: 200,
          }
        )
      );

    render(<Harness />);

    fireEvent.change(
      screen.getByPlaceholderText("اسمك الكريم"),
      {
        target: {
          value: "ع",
        },
      }
    );

    fireEvent.submit(
      screen.getByRole("button", {
        name: /إرسال الرسالة/,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          "الاسم مطلوب (حد أدنى حرفين)"
        )
      ).toBeTruthy();
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("disables submit button while loading", async () => {
    let resolveRequest;

    vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        })
    );

    render(<Harness />);

    fillValidForm();

    const submitButton = screen.getByRole("button", {
      name: /إرسال الرسالة/,
    });

    fireEvent.submit(submitButton);

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
    });

    await act(async () => {
      resolveRequest(
        new Response(
          JSON.stringify({ success: true }),
          {
            status: 200,
          }
        )
      );
    });

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
    });
  });

  it("sends the correct form data to the API", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(
          JSON.stringify({ success: true }),
          {
            status: 200,
          }
        )
      );

    render(<Harness />);

    fillValidForm();

    fireEvent.submit(
      screen.getByRole("button", {
        name: /إرسال الرسالة/,
      })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const [, options] = fetchMock.mock.calls[0];

    expect(options.method).toBe("POST");

    expect(options.headers).toEqual({
      "Content-Type": "application/json",
    });

    expect(
      JSON.parse(options.body)
    ).toEqual({
      name: "عميل",
      email: "client@example.com",
      phone: "01000000000",
      message: "أريد صفحة هبوط احترافية.",
    });
  });
});