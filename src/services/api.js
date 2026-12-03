// Real-time API Service Client for Narasimha Reddy Restaurant

const API_BASE = '/api';

export async function fetchDishesFromApi(fallbackDishes) {
  try {
    const res = await fetch(`${API_BASE}/dishes`);
    if (!res.ok) throw new Error('Failed to fetch dishes');
    const data = await res.json();
    return data.dishes || fallbackDishes;
  } catch (err) {
    console.warn('API dishes fetch failed, using local fallback:', err.message);
    return fallbackDishes;
  }
}

export async function addDishToApi(newDish) {
  try {
    const res = await fetch(`${API_BASE}/dishes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDish)
    });
    if (!res.ok) throw new Error('Failed to create dish on backend');
    const data = await res.json();
    return data.dish;
  } catch (err) {
    console.warn('API create dish failed, saving locally:', err.message);
    return newDish;
  }
}

export async function fetchOrdersFromApi(fallbackOrders) {
  try {
    const res = await fetch(`${API_BASE}/orders`);
    if (!res.ok) throw new Error('Failed to fetch orders');
    const data = await res.json();
    return data.orders || fallbackOrders;
  } catch (err) {
    console.warn('API orders fetch failed, using local fallback:', err.message);
    return fallbackOrders;
  }
}

export async function submitOrderToApi(orderData) {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (!res.ok) throw new Error('Failed to place order on backend');
    const data = await res.json();
    return data.order;
  } catch (err) {
    console.warn('API order failed, using local order object:', err.message);
    return orderData;
  }
}

export async function submitReservationToApi(reservationData) {
  try {
    const res = await fetch(`${API_BASE}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservationData)
    });
    if (!res.ok) throw new Error('Failed to submit reservation to backend');
    const data = await res.json();
    return data.reservation;
  } catch (err) {
    console.warn('API reservation failed, using local:', err.message);
    return reservationData;
  }
}

export async function fetchUsersFromApi() {
  try {
    const res = await fetch(`${API_BASE}/users`);
    if (!res.ok) throw new Error('Failed to fetch users');
    return await res.json();
  } catch (err) {
    console.warn('API users fetch failed:', err.message);
    return { success: false, users: [], totalMembers: 128 };
  }
}

export async function registerUserToApi(userData) {
  try {
    const res = await fetch(`${API_BASE}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error('Failed to register user');
    const data = await res.json();
    return data.user;
  } catch (err) {
    console.warn('API register user failed:', err.message);
    return {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+91 8247804969',
      role: 'Valued Family Member',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    };
  }
}

export async function checkServerHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return { online: false };
    const data = await res.json();
    return { online: true, ...data };
  } catch {
    return { online: false };
  }
}

// Connect to Server-Sent Events (SSE) for Real-Time Live Sync
export function connectRealTimeStream(handlers) {
  let eventSource = null;
  try {
    eventSource = new EventSource(`${API_BASE}/events`);

    eventSource.addEventListener('connected', (e) => {
      try {
        const data = JSON.parse(e.data);
        if (handlers.onConnect) handlers.onConnect(data);
      } catch {
        // ignore parse error
      }
    });

    eventSource.addEventListener('dish_added', (e) => {
      try {
        const dish = JSON.parse(e.data);
        if (handlers.onDishAdded) handlers.onDishAdded(dish);
      } catch {
        // ignore parse error
      }
    });

    eventSource.addEventListener('order_placed', (e) => {
      try {
        const order = JSON.parse(e.data);
        if (handlers.onOrderPlaced) handlers.onOrderPlaced(order);
      } catch {
        // ignore parse error
      }
    });

    eventSource.addEventListener('order_status_update', (e) => {
      try {
        const update = JSON.parse(e.data);
        if (handlers.onOrderStatusUpdate) handlers.onOrderStatusUpdate(update);
      } catch {
        // ignore parse error
      }
    });

    eventSource.addEventListener('test_ping', (e) => {
      try {
        const ping = JSON.parse(e.data);
        if (handlers.onTestPing) handlers.onTestPing(ping);
      } catch {
        // ignore parse error
      }
    });

    eventSource.onerror = () => {
      if (handlers.onError) handlers.onError();
    };
  } catch (err) {
    console.warn('Could not establish real-time SSE stream:', err);
  }

  return () => {
    if (eventSource) {
      eventSource.close();
    }
  };
}

export async function triggerTestBroadcast() {
  try {
    const res = await fetch(`${API_BASE}/events/test`, { method: 'POST' });
    return await res.json();
  } catch (err) {
    console.warn('Test broadcast failed:', err);
    return { success: false };
  }
}
