import assert from "node:assert/strict";
import test from "node:test";
import { parseContact } from "./contact.ts";

const valid = {
  name: " Asha ",
  email: "asha@example.com",
  countryCode: "+91",
  phone: "98765 43210",
  subject: "Role",
  message: "Hello",
};

test("accepts a valid message and joins the phone number", () => {
  assert.deepEqual(parseContact(valid), {
    name: "Asha",
    email: "asha@example.com",
    phone: "+91 98765 43210",
    subject: "Role",
    message: "Hello",
  });
  assert.equal(parseContact({ ...valid, phone: "" })?.phone, "");
});

test("rejects missing, malformed and oversized fields", () => {
  for (const bad of [
    { name: "  " },
    { email: "asha@" },
    { message: "" },
    { message: "x".repeat(5001) },
    { subject: 5 },
    { phone: "call me" },
    { phone: "12" },
    { countryCode: "+000" },
  ]) {
    assert.equal(parseContact({ ...valid, ...bad }), null, JSON.stringify(bad).slice(0, 60));
  }
  assert.equal(parseContact(null), null);
});
