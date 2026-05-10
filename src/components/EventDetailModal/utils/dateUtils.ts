export const calculateTimeUntil = (deadline: string) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diff = deadlineDate.getTime() - now.getTime();

  if (diff <= 0) {
    return { timeString: 'Registrations Closed', isExpired: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);

  if (days > 0) {
    return {
      timeString: `${days} day${days > 1 ? 's' : ''} left`,
      isExpired: false,
    };
  }
  if (hours > 0) {
    return {
      timeString: `${hours} hour${hours > 1 ? 's' : ''} left`,
      isExpired: false,
    };
  }
  return {
    timeString: `${minutes} minute${minutes > 1 ? 's' : ''} left`,
    isExpired: false,
  };
};

export const formatDateDisplay = (dateString: string) => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-IN', options);
};

export const formatTimeDisplay = (dateString: string, timezone = 'IST') => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
  return date.toLocaleTimeString('en-IN', options) + ' ' + timezone;
};
