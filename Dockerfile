# Use a minimal node image
FROM node:20-alpine

# Set environment to production
ENV NODE_ENV=production

# Install pnpm globally and set the working directory
RUN npm install -g pnpm && mkdir -p /app
WORKDIR /app

# Copy lockfile and package.json for dependency installation
COPY package.json pnpm-lock.yaml ./

# Install all dependencies first (pnpm-install is fast due to content-addressable storage)
# This includes dev dependencies needed for the build step (tsc or webpack)
RUN pnpm install --frozen-lockfile

# Copy source code and run the build command
# The build command creates the 'dist' directory
COPY . .
RUN pnpm run build

# Prune dev dependencies to minimize the final image size
RUN pnpm prune --prod

# Expose the application port
EXPOSE 3000

# Command to run the application (uses the compiled output)
CMD [ "pnpm", "start" ]