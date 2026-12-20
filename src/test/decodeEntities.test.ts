import { describe, it, expect } from "vitest";
import { decodeEntities } from "@/lib/decodeEntities";

describe("decodeEntities", () => {
  it("decodes named, numeric and double-encoded entities", () => {
    expect(decodeEntities("Sales &amp; Marketing")).toBe("Sales & Marketing");
    expect(decodeEntities("R&amp;amp;D")).toBe("R&D");
    expect(decodeEntities("Manager&#8217;s &#x26; Co")).toBe("Manager’s & Co");
  });
  it("leaves plain text and unknown entities alone", () => {
    expect(decodeEntities("Tom & Jerry &nope;")).toBe("Tom & Jerry &nope;");
    expect(decodeEntities(null)).toBe("");
  });
});
