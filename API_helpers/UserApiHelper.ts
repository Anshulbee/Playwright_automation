import { APIRequestContext, APIRequest, expect } from "@playwright/test";

export interface UserPayload {
  name: string;
  email: string;
  password: string;
  title?: string;
  birth_date?: string;
  birth_month?: string;
  birth_year?: string;
  firstname?: string;
  lastname?: string;
  company?: string;
  address1?: string;
  address2?: string;
  country?: string;
  zipcode?: string;
  state?: string;
  city?: string;
  mobile_number?: string;
}

  export class UserApiHelper {
    readonly request: APIRequestContext;
    private readonly baseUrl = 'https://automationexercise.com';

    constructor(request: APIRequestContext) {
        this.request = request;
    }

  /**
   * Creates a fresh user account via POST /api/createAccount
   * Fills optional profile fields with sensible defaults if omitted.
   */
  async createAccount(user: UserPayload) {
    const response = await this.request.post(`${this.baseUrl}/api/createAccount`, {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: user.title ?? 'Mr',
        birth_date: user.birth_date ?? '10',
        birth_month: user.birth_month ?? 'May',
        birth_year: user.birth_year ?? '1995',
        firstname: user.firstname ?? user.name,
        lastname: user.lastname ?? 'TestUser',
        company: user.company ?? 'AutomationCorp',
        address1: user.address1 ?? '123 Main Street',
        address2: user.address2 ?? '',
        country: user.country ?? 'India',
        zipcode: user.zipcode ?? '110058',
        state: user.state ?? 'Delhi',
        city: user.city ?? 'New Delhi',
        mobile_number: user.mobile_number ?? '9876543210',
      },
    });

    expect(
  response.ok(),
  `HTTP ${response.status()} (${response.url()}): ${await response.text()}`
).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode, `Failed to create user: ${body.message}`).toBe(201);
    return body;
  }

  /**
   * Disposes the user account via DELETE /api/deleteAccount
   */
  async deleteAccount(email: string, password: string) {
    const response = await this.request.delete(`${this.baseUrl}/api/deleteAccount`, {
      form: {
        email,
        password,},});

    expect(
  response.ok(),
  `HTTP ${response.status()} (${response.url()}): ${await response.text()}`
).toBeTruthy();
    const body = await response.json();
    //expect(body.responseCode, `Account deleted!`).toBe(200);
    expect(body.responseCode, `Failed to delete user: ${body.message}`).toBe(200);
    return body;
  }

  /**
   * Optional: Verify user details exist via GET /api/getUserDetailByEmail
   */
  async getUserByEmail(email: string) {
    const response = await this.request.get(`${this.baseUrl}/getUserDetailByEmail`, {
      params: { email },
    });

    expect(response.ok()).toBeTruthy();
    return await response.json();
  }
}