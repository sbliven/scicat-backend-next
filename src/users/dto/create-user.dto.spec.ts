import * as fs from "fs";
import { load } from "js-yaml";
import { isCreateUserDto, isCreateUserDtoArray } from "./create-user.dto";

describe("isCreateUserDto", () => {
  const user = { username: "user", email: "user@your.site" };

  it("should accept a user without optional fields", () => {
    expect(isCreateUserDto(user)).toBe(true);
  });

  it("should accept a single role", () => {
    expect(isCreateUserDto({ ...user, role: "group1" })).toBe(true);
  });

  it("should accept a list of roles", () => {
    expect(isCreateUserDto({ ...user, role: ["group1", "group2"] })).toBe(true);
  });

  it("should reject roles that are not strings", () => {
    expect(isCreateUserDto({ ...user, role: 1 })).toBe(false);
    expect(isCreateUserDto({ ...user, role: ["group1", 2] })).toBe(false);
  });

  it("should reject missing required fields and unknown fields", () => {
    expect(isCreateUserDto({ username: "user" })).toBe(false);
    expect(isCreateUserDto({ ...user, unknown: "value" })).toBe(false);
  });
});

describe("isCreateUserDtoArray", () => {
  it("should accept the functional accounts used by the API tests", () => {
    const data = fs.readFileSync("test/config/functionalAccounts.json", "utf8");
    expect(isCreateUserDtoArray(load(data))).toBe(true);
  });
});
