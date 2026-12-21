import dev from './environments/dev.json';
import qa from './environments/qa.json';
import sit from './environments/sit.json';
import uat from './environments/uat.json';

const environments = {
  dev,
  qa,
  sit,
  uat
};

export type Environment = keyof typeof environments;

export const getEnvironmentConfig = (
  environment: string
) => {
  const selectedEnvironment =
    environment.toLowerCase() as Environment;

  if (!Object.prototype.hasOwnProperty.call(
    environments,
    selectedEnvironment
  )) {
    throw new Error(
      `Invalid environment: ${environment}. Use dev, qa, sit or uat.`
    );
  }

  return environments[selectedEnvironment];
};