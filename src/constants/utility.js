import { toast } from 'react-toastify';

export const stringify = (params) => {
  return { 0: JSON.stringify(params) };
};

export const updateObject = (oldObject, updatedProperties) => {
  return {
    ...oldObject,
    ...updatedProperties
  };
};

export const isArray = (a) => {
  return !!a && a.constructor === Array;
};

export const isObject = (a) => {
  return !!a && a.constructor === Object;
};

export const showError = (data, autoClose) => {
  let text, timeOut;
  data ? (text = data) : (text = `Error, try again`);
  autoClose ? (timeOut = autoClose) : (timeOut = 4000);

  return toast.error(text, {
    position: 'bottom-right',
    autoClose: timeOut,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined
  });
};

export const showSuccess = (data, autoClose) => {
  let text, timeOut;
  data ? (text = data) : (text = `Success!`);
  autoClose ? (timeOut = autoClose) : (timeOut = 4000);

  return toast.success(text, {
    position: 'bottom-right',
    autoClose: timeOut,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined
  });
};

export const uploadToast = (data) => {
  let text;
  data ? (text = data) : (text = `Success!`);

  return toast.success(text, {
    position: 'bottom-right',
    autoClose: false,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined
  });
};

export const handleThumbError = (e) => {
  e.target.src = '/no-thumbnail.png';
};

export const handleCompanyImageError = (e) => {
  e.target.src = '/no-thumbnail.png';
};

export const handleAvatarError = (e) => {
  e.target.src = '/no-thumbnail.png';
};

export const convertJsonToQueryString = (json) => {
  let queryString = '';
  if (json) {
    const stringCount = Object.keys(json).length - 1;
    Object.keys(json).forEach((item, index) => {
      if (json[item] !== '') {
        queryString += `${item}=${json[item]}${index < stringCount ? '&' : ''}`;
      }
    });
  }
  return queryString;
};


export const getFileExtension = (url) => {
  const parts = url?.split('.');
  if (parts?.length > 0) {
    return parts[parts.length - 1].toLowerCase();
  }
  return null;
}


export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  date.setMinutes(date.getMinutes() + 210);
  const formattedDate = date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    timeZoneName: 'short',
  });

  return formattedDate;
}



export function formatBytes(bytes, decimals = 2) {
  if (!+bytes) return '0 Bytes'

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}


