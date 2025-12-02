# Careers Page Backend

A dynamic career page builder that allows companies to create and customize their career pages with various content sections, including hero banners, image+text sections, and job listings.

## 🚀 Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn
- AWS Account (with SAM CLI configured)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/akshit-02/careers-page-be.git
   cd careers-page-be
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Configure your AWS environment

   ```bash
   aws configure
   ```

4. Build the project

   ```bash
   sam build
   ```

5. Validate the project

   ```bash
   sam validate
   ```

6. Deploy the project

   ```bash
   sam deploy --guided
   ```

## 🚧 Improvement Plan

- Add more section types in theme editor
- Give more control over theme editor
- Enhance error handling
- Add user roles and permissions
