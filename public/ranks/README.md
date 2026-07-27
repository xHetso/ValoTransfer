# Иконки рангов

Положите сюда PNG (или SVG) файлы иконок рангов Valorant с именно такими именами — компонент `RankBadge` будет искать файлы по этому шаблону: `/ranks/<slug>.png`.

Ожидаемые файлы (27 иконок с под-уровнями + Radiant без под-уровня):

```
iron-1.png       iron-2.png       iron-3.png
bronze-1.png     bronze-2.png     bronze-3.png
silver-1.png     silver-2.png     silver-3.png
gold-1.png       gold-2.png       gold-3.png
platinum-1.png   platinum-2.png   platinum-3.png
diamond-1.png    diamond-2.png    diamond-3.png
ascendant-1.png  ascendant-2.png  ascendant-3.png
immortal-1.png   immortal-2.png   immortal-3.png
radiant.png
```

После того как файлы будут на месте, скажите — обновлю тип `RankTier` и `RankBadge.vue`, чтобы использовать эти изображения вместо текущих CSS-ромбов.
