import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Type__3 {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface Type__1 {
    businessHours: string;
    email: string;
    address: string;
    phone: string;
}
export interface Type {
    country: string;
    services: Array<string>;
}
export type Time = bigint;
export interface Type__4 {
    id: bigint;
    destination: string;
    name: string;
    travelDates: string;
    travelers: bigint;
    notes: string;
    timestamp: Time;
}
export interface Type__2 {
    id: bigint;
    serviceType: string;
    country: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface backendInterface {
    addCountryServices(country: string, servicesArray: Array<string>): Promise<void>;
    getAllBookingRequests(): Promise<Array<Type__4>>;
    getAllContactMessages(): Promise<Array<Type__3>>;
    getAllServiceInquiries(): Promise<Array<Type__2>>;
    getCompanyInfo(): Promise<Type__1>;
    getCountriesAndServices(): Promise<Array<Type>>;
    submitBookingRequest(name: string, destination: string, travelDates: string, travelers: bigint, notes: string): Promise<bigint>;
    submitContactMessage(name: string, email: string, message: string): Promise<bigint>;
    submitServiceInquiry(name: string, email: string, phone: string, country: string, serviceType: string, message: string): Promise<bigint>;
    updateCountryServices(country: string, servicesArray: Array<string>): Promise<void>;
}
