import useSWR from 'swr';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const getHeaders = () => {
  // Read from local storage safely (client-side only)
  let userId = 'Guest';
  if (typeof window !== 'undefined') {
    const isConnected = localStorage.getItem('walletConnected');
    if (isConnected === 'true') userId = 'User1';
  }
  
  return {
    'Content-Type': 'application/json',
    'x-user-id': userId
  };
};

export const fetcher = async (url: string) => {
  const res = await fetch(`${API_URL}${url}`, {
    headers: getHeaders()
  });

  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.');
    (error as any).info = await res.json();
    (error as any).status = res.status;
    throw error;
  }
  return res.json();
};

export function useAllCampaigns() {
  return useSWR('/campaigns', fetcher);
}

export function useCampaign(id: string) {
  return useSWR(id ? `/campaigns/${id}` : null, fetcher);
}
