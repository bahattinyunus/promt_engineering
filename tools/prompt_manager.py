#!/usr/bin/env python
# -*- coding: utf-8 -*-

import os
import sys
import re
import platform
import subprocess
import argparse
import json

# Terminal kodlama sorunlarını önlemek için encoding ayarı (özellikle Windows için)
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
if sys.stderr.encoding != 'utf-8':
    try:
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

# ANSI Renk Kodları
HAS_TTY = sys.stdout.isatty()

def colorize(text, color_code):
    if HAS_TTY:
        return f"\033[{color_code}m{text}\033[0m"
    return text

GREEN = "92"
YELLOW = "93"
BLUE = "94"
RED = "91"
CYAN = "96"
MAGENTA = "95"
BOLD = "1"

def copy_to_clipboard(text):
    """Sistem panosuna (clipboard) metin kopyalar (Ek kütüphane gerektirmez)."""
    try:
        system = platform.system()
        if system == "Windows":
            # clip.exe Windows'ta varsayılan olarak bulunur
            process = subprocess.Popen(['clip'], stdin=subprocess.PIPE, text=True, encoding='utf-8')
            process.communicate(input=text)
            return True
        elif system == "Darwin":
            # macOS'ta pbcopy
            process = subprocess.Popen(['pbcopy'], stdin=subprocess.PIPE, text=True, encoding='utf-8')
            process.communicate(input=text)
            return True
        else:
            # Linux'ta xclip veya xsel deneyelim
            for cmd in [['xclip', '-selection', 'clipboard'], ['xsel', '-b']]:
                try:
                    process = subprocess.Popen(cmd, stdin=subprocess.PIPE, text=True, encoding='utf-8')
                    process.communicate(input=text)
                    return True
                except FileNotFoundError:
                    continue
            return False
    except Exception as e:
        print(colorize(f"Pano kopyalama hatası: {e}", RED))
        return False

def list_prompts(root_dir):
    """Dizindeki tüm markdown prompt dosyalarını bulur."""
    prompts = []
    for root, dirs, files in os.walk(root_dir):
        # tools, .git, web ve assets klasörlerini atla
        if any(x in root.split(os.sep) for x in ['tools', '.git', 'assets', '.gemini', 'web']):
            continue
        for file in files:
            if file.endswith(".md") and file != "README.md" and file != "CONTRIBUTING.md" and file != "CODE_OF_CONDUCT.md":
                category = os.path.basename(root)
                full_path = os.path.join(root, file)
                
                # Başlığı (Title) dosya içeriğinden oku
                title = file
                description = ""
                try:
                    with open(full_path, 'r', encoding='utf-8') as f:
                        lines = f.readlines()
                        for line in lines:
                            if line.startswith("# "):
                                title = line.replace("# ", "").strip()
                            elif line.startswith("**Açıklama:**"):
                                description = line.replace("**Açıklama:**", "").strip()
                except Exception:
                    pass
                
                prompts.append({
                    'category': category,
                    'file_name': file,
                    'title': title,
                    'description': description,
                    'path': full_path
                })
    
    # Kategori ve isme göre sırala
    prompts.sort(key=lambda x: (x['category'], x['title']))
    return prompts

def extract_placeholders(content):
    """Metindeki [DEĞİŞKEN] yapılarını bulur (Markdown linklerini ve resimlerini hariç tutar)."""
    # (?<!\!)\[([^\]\n]+)\](?!\() -> ! ile başlamayan ve ( ile devam etmeyen [] yapıları
    placeholders = re.findall(r'(?<!\!)\[([^\]\n]+)\](?!\()', content)
    
    valid = []
    for p in placeholders:
        p_clean = p.strip()
        # Çok uzun veya boş olanları eleyelim, linklerin içindeki bazı özel durumları temizleyelim
        if p_clean and len(p_clean) < 100 and p_clean not in valid:
            valid.append(p_clean)
    return valid

def process_prompt_variables(content):
    """Kullanıcıdan değişken değerlerini alır ve promptu günceller."""
    placeholders = extract_placeholders(content)
    if not placeholders:
        return content, False

    print(colorize("\n📝 Bu prompt dinamik değişkenler içeriyor. Lütfen doldurun:", BOLD + YELLOW))
    print(colorize("İpucu: Değişiklik yapmak istemiyorsanız varsayılan haliyle bırakmak için Enter'a basın.\n", CYAN))
    
    updated_content = content
    for p in placeholders:
        # Prompt user for value
        val = input(f"👉 {colorize(p, BOLD)}: ").strip()
        if val:
            # Replace occurrences of [p] with val
            updated_content = updated_content.replace(f"[{p}]", val)
            
    return updated_content, True

def show_prompt_detail(prompt_info, fill_vars=True):
    """Bir promptun detaylarını gösterir ve isteğe bağlı olarak panoya kopyalar."""
    try:
        with open(prompt_info['path'], 'r', encoding='utf-8') as f:
            content = f.read()
            
        print("\n" + colorize("="*60, BLUE))
        print(colorize(f"Kategori: {prompt_info['category'].upper()}", BOLD + CYAN))
        print(colorize(f"Dosya: {prompt_info['file_name']}", BOLD))
        print(colorize("="*60, BLUE))
        
        # Değişken doldurma işlemi
        copied_content = content
        is_modified = False
        if fill_vars:
            copied_content, is_modified = process_prompt_variables(content)
            
        print("\n" + colorize("--- PROMPT İÇERİĞİ ---", BOLD + GREEN))
        print(copied_content)
        print(colorize("="*60, BLUE))
        
        # Kopyalama seçeneği
        copy_choice = input("\n📋 Bu prompt içeriğini panoya kopyalamak ister misiniz? (E/h): ").strip().lower()
        if copy_choice in ['', 'e', 'yes', 'y']:
            prompt_text = extract_raw_prompt(copied_content)
            if copy_to_clipboard(prompt_text):
                print(colorize("\n✨ Prompt başarıyla panoya kopyalandı! Doğrudan yapay zekaya yapıştırabilirsiniz.", BOLD + GREEN))
            else:
                print(colorize("\n❌ Panoya kopyalanamadı. Lütfen yukarıdan manuel olarak kopyalayın.", RED))
        
        if is_modified:
            input("\nDevam etmek için Enter'a basın (Orijinal dosya değiştirilmemiştir)...")
        else:
            input("\nDevam etmek için Enter'a basın...")
            
    except Exception as e:
        print(colorize(f"Hata: {e}", RED))

def extract_raw_prompt(markdown_content):
    """Markdown içeriğinden sadece '## Prompt' altındaki alıntı veya kod bloklarını ayıklar."""
    lines = markdown_content.split('\n')
    prompt_lines = []
    in_prompt_section = False
    
    for line in lines:
        if line.startswith('## Prompt'):
            in_prompt_section = True
            continue
        elif in_prompt_section and line.startswith('## '):
            # Diğer bölüme geçtik (örn: ## İpuçları)
            break
        
        if in_prompt_section:
            prompt_lines.append(line)
            
    raw_text = '\n'.join(prompt_lines).strip()
    
    # Alıntı (>) karakterlerini temizleyelim
    cleaned_lines = []
    for line in raw_text.split('\n'):
        if line.strip().startswith('>'):
            # Remove leading > and space
            cleaned = line.strip()[1:]
            if cleaned.startswith(' '):
                cleaned = cleaned[1:]
            cleaned_lines.append(cleaned)
        else:
            cleaned_lines.append(line)
            
    return '\n'.join(cleaned_lines).strip()

def extract_tips(markdown_content):
    """Markdown içeriğinden '## İpuçları' altındaki satırları ayıklar."""
    lines = markdown_content.split('\n')
    tips_lines = []
    in_tips_section = False
    
    for line in lines:
        if line.startswith('## İpuçları'):
            in_tips_section = True
            continue
        elif in_tips_section and line.startswith('## '):
            break
        
        if in_tips_section:
            tips_lines.append(line)
            
    return '\n'.join(tips_lines).strip()

def search_prompts(prompts, query):
    """Prompt listesi içinde arama yapar (dosya adı, başlık, açıklama ve dosya içeriğinde)."""
    results = []
    query_lower = query.lower()
    for p in prompts:
        # Önce meta verilere bak
        if (query_lower in p['title'].lower() or 
            query_lower in p['category'].lower() or 
            query_lower in p['description'].lower() or 
            query_lower in p['file_name'].lower()):
            results.append(p)
            continue
            
        # Sonra dosya içeriğine bak
        try:
            with open(p['path'], 'r', encoding='utf-8') as f:
                content = f.read().lower()
                if query_lower in content:
                    results.append(p)
        except Exception:
            pass
            
    return results

def slugify(text):
    """Metni dosya adı olmaya uygun hale getirir (Tüm karakterleri küçük harfe çevirir, boşlukları tire yapar)."""
    # Türkçe karakter dönüştürme
    translations = {
        'ı': 'i', 'İ': 'i', 'ş': 's', 'Ş': 's', 'ğ': 'g', 'Ğ': 'g',
        'ü': 'u', 'Ü': 'u', 'ö': 'o', 'Ö': 'o', 'ç': 'c', 'Ç': 'c'
    }
    for search, replace in translations.items():
        text = text.replace(search, replace)
    text = text.lower()
    text = re.sub(r'[^a-z0-9\s-]', '', text)
    text = re.sub(r'[\s-]+', '-', text)
    return text.strip('-')

def build_web(root_dir):
    """Tüm prompt şablonlarını web/prompts_data.js dosyasına derler."""
    prompts = list_prompts(root_dir)
    compiled_data = []
    
    for p in prompts:
        try:
            with open(p['path'], 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Ek meta verileri çıkar
            model = ""
            for line in content.split('\n'):
                if line.startswith("**Model:**"):
                    model = line.replace("**Model:**", "").strip()
                    break
            
            placeholders = extract_placeholders(content)
            raw_prompt = extract_raw_prompt(content)
            tips = extract_tips(content)
            
            compiled_data.append({
                'category': p['category'],
                'file_name': p['file_name'],
                'title': p['title'],
                'description': p['description'],
                'model': model,
                'placeholders': placeholders,
                'raw_prompt': raw_prompt,
                'tips': tips
            })
        except Exception as e:
            print(colorize(f"Hata ({p['file_name']}): {e}", RED))
            
    web_dir = os.path.join(root_dir, 'web')
    if not os.path.exists(web_dir):
        os.makedirs(web_dir)
        
    js_path = os.path.join(web_dir, 'prompts_data.js')
    try:
        json_str = json.dumps(compiled_data, ensure_ascii=False, indent=2)
        js_content = f"// Bu dosya otomatik oluşturulmuştur. Manuel düzenlemeyin.\nconst PROMPTS_DATA = {json_str};\n"
        with open(js_path, 'w', encoding='utf-8') as f:
            f.write(js_content)
        print(colorize(f"\n✨ Web verileri başarıyla derlendi: {js_path}", BOLD + GREEN))
        return True
    except Exception as e:
        print(colorize(f"Derleme hatası: {e}", RED))
        return False

def create_prompt_interactively(root_dir):
    """Kullanıcıyı yönlendirerek interaktif şekilde yeni bir prompt dosyası oluşturur."""
    print(colorize("\n🆕 Yeni Prompt Şablonu Oluşturucu", BOLD + GREEN))
    print(colorize("Çıkmak için Ctrl+C tuşlarına basabilirsiniz.\n", YELLOW))
    
    try:
        # 1. Kategori seçimi
        categories = ['coding', 'images', 'productivity', 'writing']
        print(colorize("📁 Kategori Seçin:", BOLD))
        for idx, cat in enumerate(categories):
            print(f"{idx + 1}. {cat}")
        print(f"{len(categories) + 1}. [Yeni Kategori Oluştur]")
        
        cat_choice = input("\nSeçiminiz: ").strip()
        if cat_choice.isdigit():
            cat_idx = int(cat_choice) - 1
            if 0 <= cat_idx < len(categories):
                category = categories[cat_idx]
            elif cat_idx == len(categories):
                category = input("Yeni kategori adı (İngilizce küçük harflerle, örn: education): ").strip().lower()
                category = slugify(category)
            else:
                print(colorize("Geçersiz seçim. Varsayılan olarak 'coding' seçildi.", YELLOW))
                category = 'coding'
        else:
            category = 'coding'
            
        # 2. Meta Bilgileri
        title = input(f"📝 {colorize('Prompt Başlığı', BOLD)}: ").strip()
        if not title:
            print(colorize("Hata: Başlık boş olamaz.", RED))
            return
            
        description = input(f"ℹ️ {colorize('Açıklama', BOLD)}: ").strip()
        model = input(f"🤖 {colorize('Önerilen Model', BOLD)} (örn: GPT-4, Claude 3.5): ").strip()
        
        # 3. Prompt İçeriği
        print(colorize("\n💬 Prompt İçeriğini Girin (Bitirmek için yeni satırda 'END' yazın):", BOLD))
        prompt_lines = []
        while True:
            line = input()
            if line.strip() == 'END':
                break
            prompt_lines.append(line)
        prompt_content = '\n'.join(prompt_lines).strip()
        
        if not prompt_content:
            print(colorize("Hata: Prompt içeriği boş olamaz.", RED))
            return
            
        # 4. İpuçları
        print(colorize("\n💡 İpuçları Girin (Varsa, bitirmek için yeni satırda 'END' yazın):", BOLD))
        tips_lines = []
        while True:
            line = input()
            if line.strip() == 'END':
                break
            tips_lines.append(line)
        tips_content = '\n'.join(tips_lines).strip()
        
        # Markdown Dosya İçeriğini Oluştur
        md_content = f"# {title}\n\n"
        if description:
            md_content += f"**Açıklama:** {description}\n"
        if model:
            md_content += f"**Model:** {model}\n"
        md_content += f"**Kategori:** {category.capitalize()}\n\n"
        
        md_content += "## Prompt\n\n"
        for line in prompt_content.split('\n'):
            md_content += f"> {line}\n"
            
        if tips_content:
            md_content += "\n## İpuçları\n"
            for line in tips_content.split('\n'):
                stripped = line.strip()
                if stripped:
                    if stripped.startswith('*') or stripped.startswith('-'):
                        md_content += f"{line}\n"
                    else:
                        md_content += f"* {line}\n"
                else:
                    md_content += "\n"
        
        # Dosya adını belirle ve kaydet
        file_name = slugify(title) + ".md"
        category_dir = os.path.join(root_dir, 'prompts', category)
        if not os.path.exists(category_dir):
            os.makedirs(category_dir)
            
        file_path = os.path.join(category_dir, file_name)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(md_content)
            
        print(colorize(f"\n🏆 Prompt başarıyla oluşturuldu: {file_path}", BOLD + GREEN))
        
        # Web verilerini otomatik güncelle
        build_web(root_dir)
        
    except KeyboardInterrupt:
        print(colorize("\n\nİşlem kullanıcı tarafından iptal edildi.", YELLOW))

def export_prompt_to_file(prompt_info):
    """Bir promptun değişkenlerini doldurup dosyaya kaydeder."""
    try:
        with open(prompt_info['path'], 'r', encoding='utf-8') as f:
            content = f.read()
            
        print(colorize(f"\n💾 Prompt Dışa Aktarma: {prompt_info['title']}", BOLD + CYAN))
        
        # Değişkenleri doldur
        updated_content, _ = process_prompt_variables(content)
        prompt_text = extract_raw_prompt(updated_content)
        
        # Varsayılan dosya adı oluştur
        default_name = slugify(prompt_info['title']) + "_output.txt"
        file_path = input(f"\nDosya kaydetme yolu [{default_name}]: ").strip()
        if not file_path:
            file_path = default_name
            
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(prompt_text)
            
        print(colorize(f"\n✨ Başarıyla kaydedildi: {os.path.abspath(file_path)}", BOLD + GREEN))
    except Exception as e:
        print(colorize(f"Dışa aktarma hatası: {e}", RED))

def display_menu(prompts):
    """Ana interaktif menüyü gösterir."""
    print("\n" + colorize("--- 🤖 PROMPT ENGINEERING YÖNETİCİSİ ---", BOLD + GREEN))
    print(colorize(f"Toplam {len(prompts)} prompt şablonu bulundu.\n", CYAN))
    
    current_category = ""
    for idx, prompt in enumerate(prompts):
        if prompt['category'] != current_category:
            current_category = prompt['category']
            print(colorize(f"\n📂 {current_category.upper()}", BOLD + BLUE))
            print("-" * 30)
            
        print(f"{colorize(str(idx + 1), BOLD + GREEN)}: {prompt['title']} {colorize('(' + prompt['file_name'] + ')', '90')}")
        if prompt['description']:
            print(f"   {colorize(prompt['description'], '90')}")
            
    print("\n" + "-" * 30)
    print(colorize("A", BOLD + YELLOW) + ": Promptlarda Ara")
    print(colorize("Y", BOLD + YELLOW) + ": Yeni Prompt Oluştur")
    print(colorize("W", BOLD + YELLOW) + ": Web Verilerini Derle")
    print(colorize("D", BOLD + YELLOW) + ": Promptu Dosyaya Kaydet")
    print(colorize("0", BOLD + RED) + ": Çıkış")
    return input("\nBir seçim yapın: ").strip()

def interactive_loop(root_dir):
    """Sürekli çalışan interaktif menü döngüsü."""
    while True:
        prompts = list_prompts(root_dir)
        choice = display_menu(prompts)
        
        if choice == '0':
            print(colorize("\nGüle güle! 👋", BOLD + GREEN))
            break
            
        if choice.lower() == 'a':
            query = input("\nArama terimi girin: ").strip()
            if query:
                results = search_prompts(prompts, query)
                print(colorize(f"\nArama Sonuçları ({len(results)} eşleşme):", BOLD + YELLOW))
                if not results:
                    print(colorize("Eşleşen prompt bulunamadı.", RED))
                    input("\nDevam etmek için Enter'a basın...")
                    continue
                    
                for idx, r in enumerate(results):
                    print(f"{colorize(str(idx + 1), BOLD + GREEN)}: [{r['category'].upper()}] {r['title']}")
                
                sel = input("\nGörüntülemek istediğiniz prompt numarası (Geri dönmek için Enter): ").strip()
                if sel.isdigit():
                    s_idx = int(sel) - 1
                    if 0 <= s_idx < len(results):
                        show_prompt_detail(results[s_idx])
            continue
            
        if choice.lower() == 'y':
            create_prompt_interactively(root_dir)
            continue
            
        if choice.lower() == 'w':
            build_web(root_dir)
            input("\nDevam etmek için Enter'a basın...")
            continue
            
        if choice.lower() == 'd':
            sel = input("\nDışa aktarmak istediğiniz prompt numarasını girin: ").strip()
            if sel.isdigit():
                idx = int(sel) - 1
                if 0 <= idx < len(prompts):
                    export_prompt_to_file(prompts[idx])
                else:
                    print(colorize("\nGeçersiz numara!", RED))
            input("\nDevam etmek için Enter'a basın...")
            continue
            
        if choice.isdigit():
            idx = int(choice) - 1
            if 0 <= idx < len(prompts):
                show_prompt_detail(prompts[idx])
            else:
                print(colorize("\nGeçersiz numara!", RED))
                input("Devam etmek için Enter...")
        else:
            print(colorize("\nLütfen menüdeki seçeneklerden birini girin.", RED))
            input("Devam etmek için Enter...")

def main():
    root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    parser = argparse.ArgumentParser(description="Prompt Engineering Yöneticisi CLI")
    parser.add_argument('--list', action='store_true', help="Tüm promptları listeler.")
    parser.add_argument('--search', type=str, help="Promptlar arasında arama yapar.")
    parser.add_argument('--info', type=int, help="Belirtilen indeksteki promptun detayını gösterir.")
    parser.add_argument('--copy', type=int, help="Belirtilen indeksteki promptu doğrudan kopyalar (değişken sormaz).")
    parser.add_argument('--create', action='store_true', help="İnteraktif olarak yeni bir prompt oluşturur.")
    parser.add_argument('--build-web', action='store_true', help="Tüm promptları web arayüzü için derler.")
    parser.add_argument('--export', type=int, help="Belirtilen indeksteki promptun değişkenlerini doldurup dosyaya kaydeder.")
    
    args = parser.parse_args()
    prompts = list_prompts(root_dir)
    
    if args.list:
        print(f"\n--- Toplam {len(prompts)} Prompt Şablonu ---")
        for idx, p in enumerate(prompts):
            print(f"{idx + 1}. [{p['category'].upper()}] {p['title']} ({p['file_name']})")
        sys.exit(0)
        
    if args.search:
        results = search_prompts(prompts, args.search)
        print(f"\n--- '{args.search}' Arama Sonuçları ({len(results)} adet) ---")
        for idx, r in enumerate(results):
            orig_idx = prompts.index(r) + 1
            print(f"Indeks {orig_idx}: [{r['category'].upper()}] {r['title']} ({r['file_name']})")
        sys.exit(0)
        
    if args.info is not None:
        idx = args.info - 1
        if 0 <= idx < len(prompts):
            show_prompt_detail(prompts[idx])
        else:
            print(f"Hata: Geçersiz indeks {args.info}. Toplam {len(prompts)} prompt var.")
        sys.exit(0)
        
    if args.copy is not None:
        idx = args.copy - 1
        if 0 <= idx < len(prompts):
            try:
                with open(prompts[idx]['path'], 'r', encoding='utf-8') as f:
                    content = f.read()
                prompt_text = extract_raw_prompt(content)
                if copy_to_clipboard(prompt_text):
                    print(f"Başarıyla panoya kopyalandı: {prompts[idx]['title']}")
                else:
                    print("Panoya kopyalama başarısız.")
            except Exception as e:
                print(f"Hata: {e}")
        else:
            print(f"Hata: Geçersiz indeks {args.copy}.")
        sys.exit(0)
        
    if args.create:
        create_prompt_interactively(root_dir)
        sys.exit(0)
        
    if args.build_web:
        build_web(root_dir)
        sys.exit(0)
        
    if args.export is not None:
        idx = args.export - 1
        if 0 <= idx < len(prompts):
            export_prompt_to_file(prompts[idx])
        else:
            print(f"Hata: Geçersiz indeks {args.export}.")
        sys.exit(0)
        
    # Argüman girilmediyse interaktif moda geç
    interactive_loop(root_dir)

if __name__ == "__main__":
    main()
