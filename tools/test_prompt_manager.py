#!/usr/bin/env python
# -*- coding: utf-8 -*-

import os
import unittest
from prompt_manager import (
    list_prompts,
    extract_placeholders,
    search_prompts,
    extract_raw_prompt,
    extract_tips,
    slugify,
    build_web
)

class TestPromptManager(unittest.TestCase):
    
    def setUp(self):
        # Tools klasörünün bir üst dizinini root_dir olarak al
        self.root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_list_prompts(self):
        """list_prompts fonksiyonunun doğru sayıda prompt bulduğunu ve yapısını test eder."""
        prompts = list_prompts(self.root_dir)
        self.assertIsInstance(prompts, list)
        self.assertGreater(len(prompts), 0)
        
        # Her promptun gerekli alanları içerdiğinden emin ol
        for p in prompts:
            self.assertIn('category', p)
            self.assertIn('file_name', p)
            self.assertIn('title', p)
            self.assertIn('description', p)
            self.assertIn('path', p)
            self.assertTrue(os.path.exists(p['path']))

    def test_extract_placeholders(self):
        """extract_placeholders fonksiyonunun değişkenleri doğru şekilde bulduğunu ve md linklerini elediğini test eder."""
        test_content = """
# Test Prompt
Bu bir [DEĞİŞKEN_1] testidir.
Bir başka [DEĞİŞKEN_2] değeri buradadır.
Ayrıca bir [DEĞİŞKEN_1] tekrarı.
[Python Uzmanı](./python-expert.md) linki ve ![Görsel](url) resmi elenmelidir.
        """
        placeholders = extract_placeholders(test_content)
        self.assertEqual(len(placeholders), 2)
        self.assertIn("DEĞİŞKEN_1", placeholders)
        self.assertIn("DEĞİŞKEN_2", placeholders)
        self.assertNotIn("Python Uzmanı", placeholders)
        self.assertNotIn("Görsel", placeholders)

    def test_extract_raw_prompt(self):
        """extract_raw_prompt fonksiyonunun markdown içeriğinden sadece prompt kısmını çıkardığını test eder."""
        test_content = """# Başlık
Açıklama vb.

## Prompt

> Kıdemli bir yazılımcı gibi davran.
> Görevin:
> [KOD]

## İpuçları
* İpucu 1
        """
        raw_prompt = extract_raw_prompt(test_content)
        expected = "Kıdemli bir yazılımcı gibi davran.\nGörevin:\n[KOD]"
        self.assertEqual(raw_prompt, expected)

    def test_search_prompts(self):
        """search_prompts fonksiyonunun eşleşmeleri doğru bulduğunu test eder."""
        prompts = list_prompts(self.root_dir)
        # "Python" kelimesi python-expert.md başlığında veya içeriğinde geçmeli
        results = search_prompts(prompts, "Python")
        self.assertGreater(len(results), 0)
        
        # Sonuçların gerçekten arama terimini içerdiğini doğrula
        for r in results:
            match_found = False
            if "python" in r['title'].lower() or "python" in r['category'].lower() or "python" in r['description'].lower():
                match_found = True
            else:
                with open(r['path'], 'r', encoding='utf-8') as f:
                    if "python" in f.read().lower():
                        match_found = True
            self.assertTrue(match_found)

    def test_extract_tips(self):
        """extract_tips fonksiyonunun İpuçları bölümünü doğru şekilde ayırdığını test eder."""
        test_content = """# Başlık
Açıklama vb.

## Prompt
> Görev

## İpuçları
* İpucu A
* İpucu B
"""
        tips = extract_tips(test_content)
        self.assertEqual(tips, "* İpucu A\n* İpucu B")

    def test_slugify(self):
        """slugify fonksiyonunun başlıkları güvenli dosya adlarına dönüştürdüğünü test eder."""
        self.assertEqual(slugify("Uzman Python Geliştirici"), "uzman-python-gelistirici")
        self.assertEqual(slugify("Görsel Tasarım & Mockup!"), "gorsel-tasarim-mockup")
        self.assertEqual(slugify("  Boşluklu Başlık-- "), "bosluklu-baslik")

    def test_build_web(self):
        """build_web fonksiyonunun web verilerini başarıyla derlediğini ve prompts_data.js dosyasını oluşturduğunu test eder."""
        # build_web çağrısının True döndürdüğünü kontrol et
        success = build_web(self.root_dir)
        self.assertTrue(success)
        
        # Dosyanın oluşturulduğunu doğrula
        js_path = os.path.join(self.root_dir, 'web', 'prompts_data.js')
        self.assertTrue(os.path.exists(js_path))
        
        # İçeriğinin 'const PROMPTS_DATA =' ile başladığını doğrula
        with open(js_path, 'r', encoding='utf-8') as f:
            content = f.read()
        self.assertTrue(content.strip().startswith("// Bu dosya otomatik oluşturulmuştur."))
        self.assertIn("const PROMPTS_DATA =", content)

if __name__ == "__main__":
    unittest.main()
