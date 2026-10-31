
# CamelAML Backend Architecture Plan

## 1. Backend Infrastructure
Preferred backend: Lovable Cloud
Database: PostgreSQL
Authentication: Lovable Cloud authentication
Storage: Lovable Cloud storage
Backend functions: Server-side functions

Budget: Free-first. Never automatically enable paid services.

## 2. Database Structure

### User Management
- users
- profiles
- user_roles

### AML News
- news_sources
- news_articles
- article_categories

Each article should contain:
- Headline
- Original source URL
- Source name
- Publication date
- Summary
- AI-generated article
- Category
- Article status
- Created date
- Published date

Article statuses:
- FETCHED
- DRAFT
- PENDING_REVIEW
- PUBLISHED
- REJECTED

Original source URLs must be unique to prevent duplicates.

### Learning Centre
- learning_modules
- learning_categories
- user_progress

### Quiz Engine
- quizzes
- quiz_questions
- quiz_attempts

### Mock Examinations
- mock_tests
- mock_test_questions
- mock_test_attempts

### AML Investigation Simulator
- case_studies
- case_study_questions
- case_study_attempts

### User Features
- bookmarks
- achievements
- user_achievements

## 3. User Roles

USER:
- Access learning modules.
- Take quizzes and mock tests.
- View personal performance.
- Bookmark articles.

ADMIN:
- Manage news sources.
- Review AI-generated articles.
- Approve or reject articles.
- Manage quizzes and questions.
- Manage learning modules.
- Manage case studies.
- Manage users.

Administrative permissions must be protected server-side.

## 4. AML News Automation

Proposed workflow:

1. Fetch public regulatory news.
2. Extract headline, source, URL and date.
3. Categorise the news.
4. Check for duplicates.
5. Save the news item.
6. Generate an AI article draft when free AI quota is available.
7. Save the generated article as a draft.
8. Require administrator approval.
9. Publish approved articles.

Never publish AI-generated content automatically.

## 5. AI Integration

Preferred AI provider: Google Gemini API.

Requirements:
- Use free-tier access where available.
- Store API credentials as server-side secrets.
- Never expose API keys in frontend code.
- Implement generation limits.
- Handle quota exhaustion gracefully.
- Never automatically use paid APIs.
- Never send confidential customer information to AI providers.

## 6. Security

- Enable database Row Level Security.
- Users can access their own private learning records.
- Only administrators can approve and publish news.
- Protect administrative functions.
- Never expose database service-role keys.
- Validate user inputs.
- Prevent unauthorised modifications.

## 7. Cost Policy

- Prefer free infrastructure.
- Avoid unnecessary third-party services.
- Do not enable paid billing automatically.
- Implement graceful handling of free-tier limits.
- Inform the administrator when quotas are exhausted.

## 8. Implementation Status

This document is an architecture plan only.

Do not create database tables or activate integrations until the relevant development phase.

Last updated: 31 October 2026.
