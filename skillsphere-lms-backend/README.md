# SkillSphere LMS Backend

Monolithic Spring Boot 3.x application for SkillSphere LMS.

## Features
- Course Management
- Video Streaming (AWS S3, HLS)
- Quizzes & Automated Grading
- Enrollment & Progress Tracking
- Certificate Generation (PDFBox)
- JWT Authentication (RBAC)
- Oracle 21c DB, Redis Caching

## Tech Stack
Java 17, Spring Boot 3.x, Spring Security 6, Spring Data JPA, Hibernate, Oracle 21c, Redis, Docker, AWS

## Getting Started
1. Import as Maven project
2. Configure Oracle/Redis in `application.yml`
3. Run with `mvn spring-boot:run`
