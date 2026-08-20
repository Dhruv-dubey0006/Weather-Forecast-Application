const LOG_LEVELS = {
  error: 'ERROR',
  warn: 'WARN',
  info: 'INFO',
  debug: 'DEBUG',
};

const getTimestamp = () => {
  return new Date().toISOString();
};

const formatMessage = (level, message, data = null) => {
  const timestamp = getTimestamp();
  const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
  return `[${timestamp}] [${level}] ${message}${dataStr}`;
};

const logger = {
  error: (message, data) => {
    console.error(formatMessage(LOG_LEVELS.error, message, data));
  },

  warn: (message, data) => {
    console.warn(formatMessage(LOG_LEVELS.warn, message, data));
  },

  info: (message, data) => {
    console.log(formatMessage(LOG_LEVELS.info, message, data));
  },

  debug: (message, data) => {
    if (process.env.LOG_LEVEL === 'debug') {
      console.log(formatMessage(LOG_LEVELS.debug, message, data));
    }
  },

  success: (message, data) => {
    console.log(`\x1b[32m${formatMessage('SUCCESS', message, data)}\x1b[0m`);
  },
};

export default logger;
