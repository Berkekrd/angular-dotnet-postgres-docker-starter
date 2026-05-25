.PHONY: up down clean logs ps

# macOS ._* metadata dosyalarını otomatik temizler, sonra build edip başlatır
up:
	@echo "macOS metadata dosyaları temizleniyor..."
	@find . -name "._*" -delete 2>/dev/null || true
	@echo "Servisler başlatılıyor..."
	docker compose up --build

# Servisleri durdur (veri korunur)
down:
	docker compose down

# Servisleri durdur + veritabanı volume'ünü de sil (tüm data silinir)
clean:
	docker compose down -v

# Canlı log takibi
logs:
	docker compose logs -f

# Çalışan servislerin durumunu göster
ps:
	docker compose ps
