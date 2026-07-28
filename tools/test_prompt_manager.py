#!/usr/bin/env python
# -*- coding: utf-8 -*-

import os
import unittest
from prompt_manager import (
    list_prompts,
    extract_placeholders,
    search_prompts,
    extract_raw_prompt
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

if __name__ == "__main__":
    unittest.main()
