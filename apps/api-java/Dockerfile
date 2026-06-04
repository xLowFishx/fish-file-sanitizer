# Development image for the Java backend.
# The Gradle image includes Java 17 and Gradle, matching the local requirements without pnpm involvement.
FROM gradle:8.14.3-jdk17-alpine

WORKDIR /workspace/apps/api-java

# Copy Gradle metadata first so Docker can cache dependency resolution when source changes.
COPY apps/api-java/settings.gradle apps/api-java/build.gradle ./

RUN gradle dependencies --no-daemon

COPY apps/api-java ./

EXPOSE 8080

CMD ["./gradlew", "bootRun"]
