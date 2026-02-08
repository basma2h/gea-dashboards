#!/bin/bash

# GEA Dashboards Setup Script
# سكريبت إعداد لوحات الحوافز الاستثمارية

echo "=================================="
echo "GEA Investment Dashboards Setup"
echo "إعداد لوحات الحوافز الاستثمارية"
echo "=================================="
echo ""

# Check Node.js version
echo "Checking Node.js version..."
echo "فحص إصدار Node.js..."
NODE_VERSION=$(node -v 2>/dev/null)
if [ $? -eq 0 ]; then
    echo "✓ Node.js found: $NODE_VERSION"
else
    echo "✗ Node.js not found. Please install Node.js 18 or higher."
    echo "✗ Node.js غير موجود. يرجى تثبيت Node.js 18 أو أحدث."
    exit 1
fi

echo ""

# Install dependencies
echo "Installing dependencies..."
echo "تثبيت التبعيات..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
    echo "✓ تم تثبيت التبعيات بنجاح"
else
    echo "✗ Failed to install dependencies"
    echo "✗ فشل تثبيت التبعيات"
    exit 1
fi

echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    echo "إنشاء ملف .env من القالب..."
    cp .env.example .env
    echo "✓ .env file created"
    echo "✓ تم إنشاء ملف .env"
else
    echo "ℹ .env file already exists"
    echo "ℹ ملف .env موجود بالفعل"
fi

echo ""
echo "=================================="
echo "Setup completed successfully! 🎉"
echo "تم الإعداد بنجاح! 🎉"
echo "=================================="
echo ""
echo "Next steps | الخطوات التالية:"
echo "1. npm run dev     - Start development server | تشغيل خادم التطوير"
echo "2. npm run build   - Build for production | بناء للإنتاج"
echo "3. npm run preview - Preview production build | معاينة البناء"
echo ""
echo "For deployment instructions, see DEPLOYMENT.md"
echo "لتعليمات النشر، راجع ملف DEPLOYMENT.md"
echo ""
