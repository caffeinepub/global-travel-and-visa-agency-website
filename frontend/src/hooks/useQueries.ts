import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Type, Type__1, Type__2, Type__3, Type__4 } from '../backend';

// Get all countries and services
export function useGetCountriesAndServices() {
  const { actor, isFetching } = useActor();

  return useQuery<Type[]>({
    queryKey: ['countries-services'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCountriesAndServices();
    },
    enabled: !!actor && !isFetching,
  });
}

// Submit service inquiry
export function useSubmitServiceInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      country: string;
      serviceType: string;
      message: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitServiceInquiry(
        data.name,
        data.email,
        data.phone,
        data.country,
        data.serviceType,
        data.message
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-inquiries'] });
    },
  });
}

// Get all service inquiries
export function useGetServiceInquiries() {
  const { actor, isFetching } = useActor();

  return useQuery<Type__2[]>({
    queryKey: ['service-inquiries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServiceInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

// Submit contact message
export function useSubmitContactMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitContactMessage(data.name, data.email, data.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-messages'] });
    },
  });
}

// Get all contact messages
export function useGetContactMessages() {
  const { actor, isFetching } = useActor();

  return useQuery<Type__3[]>({
    queryKey: ['contact-messages'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

// Submit booking request
export function useSubmitBookingRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      destination: string;
      travelDates: string;
      travelers: bigint;
      notes: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitBookingRequest(
        data.name,
        data.destination,
        data.travelDates,
        data.travelers,
        data.notes
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['booking-requests'] });
    },
  });
}

// Get all booking requests
export function useGetBookingRequests() {
  const { actor, isFetching } = useActor();

  return useQuery<Type__4[]>({
    queryKey: ['booking-requests'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookingRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get company info
export function useGetCompanyInfo() {
  const { actor, isFetching } = useActor();

  return useQuery<Type__1>({
    queryKey: ['company-info'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getCompanyInfo();
    },
    enabled: !!actor && !isFetching,
  });
}
