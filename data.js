/**
- Dữ liệu nội dung của 【 HƯU — 休 】
 */
window.HUU_DATA = {
  musicTracks: [
    "assets/audio/ambient-dream.aac",
    "assets/audio/song-2.mp3",
    "assets/audio/too-sweet.mp3",
  ],

  Lunas: [
    {
      id: "bianca",
      name: "Bianca",
      image: "assets/caras/bianca.jpg",
      quote: "Trong từng ánh mắt dịu dàng, luôn có một vũ trụ nhỏ luôn lặng lẽ nở hoa.",
      tone: "Dịu dàng như tia nắng sớm chạm vai trần, chỉ một cái ngoái nhìn cũng đủ khiến lòng lặng đi.",
    },
    {
      id: "bui-do",
      name: "Bùi Độ",
      image: "assets/caras/bui-do.jpg",
      quote: "Lò sưởi, cacao nóng và bánh quy bơ.",
      tone: "Hơi ấm của lò sưởi giữa đêm đông, tách cacao nóng quyện lấy mùi bánh quy bơ thơm lừng, sự điềm tĩnh của người ấy khiến mọi bão giông khựng bước ngoài cánh cửa đóng chặt.",
    },
    {
      id: "elian",
      name: "Elian",
      image: "assets/caras/elian.jpg",
      quote: "Biết đâu một ngày nắng vàng ghé cửa, mang theo một người vừa vặn để thương.",
      tone: "Chàng trai ấy ngồi giữa nắng chiều bên khung cửa sổ, mang theo cảm giác vừa vặn như đã chờ từ lâu.",
    },
    {
      id: "khanh-duy",
      name: "Khanh Duy",
      image: "assets/caras/khanh-duy.jpg",
      quote: "Con người ta thường mê đắm trước những điều không chân thật, và em là cõi mộng diệu kì nhất tôi từng mơ.",
      tone: "Trầm mặc, si mê và đầy khao khát, ấy là thứ cám dỗ lặng thầm giữa ánh nến mờ căm và màn đêm lặng lẽ.",
    },
    {
      id: "ly",
      name: "Ly",
      image: "assets/caras/ly.jpg",
      quote: "Người ta say rượu để quên đi nỗi nhớ, còn tôi say rượu để nỗi nhớ nhân lên gấp đôi.",
      tone: "Men rượu vang đỏ trong căn phòng tối, một nỗi nhớ quyến rũ càng uống lại càng tỉnh táo.",
    },
    {
      id: "mathis",
      name: "Mathis",
      image: "assets/caras/mathis.jpg",
      quote: "It's better to love tonight, than to regret tomorrow.",
      tone: "Phóng khoáng, gợi cảm và nồng nhiệt của đêm nay, anh yêu hết mình trước khi bình minh kịp gọi tên.",
    },
    {
      id: "oliver",
      name: "Oliver",
      image: "assets/caras/oliver.jpg",
      quote: "Somewhere between the rain and your arms, I stopped looking for home.",
      tone: "Mùi của nắng xuyên qua kẽ lá, vị chanh Vàng ngâm rượu và vòng tay bình yên đến mức chẳng muốn rời đi.",
    },
    {
      id: "serenity",
      name: "Serenity",
      image: "assets/caras/serenity.jpg",
      quote: "Một câu chuyện, có một vạn tám ngàn cách để kết thúc.",
      tone: "Mặt hồ lấp lánh nắng chiều và những cánh bồ công anh bay. Nàng trong trẻo, tự do nhưng vương chút nhớ nhung hoài niệm.",
    },
    {
      id: "su",
      name: "Sử",
      image: "assets/caras/su.svg",
      quote: "Có những giấc mơ quá đỗi dịu dàng, chỉ mong bình minh đừng vội đánh thức.",
      tone: "Hoa linh lan trắng, trang sách mở và ánh nắng sớm len qua rèm cửa, một giấc mơ dịu dàng đến mức chỉ mong bình minh đừng vội đánh thức.",
    },
    {
      id: "tuy",
      name: "Túy",
      image: "assets/caras/tuy.jpg",
      quote: "Không say, vẫn tỉnh, hân hạnh đón tiếp.",
      tone: "Ánh đèn vàng nơi góc quán khuya, ly thức uống đặt sẵn trên bàn, người ấy tỉnh táo, điềm nhiên và đủ lặng để lắng nghe câu chuyện đêm muộn.",
    },
  ],

  rooms: [
    {
      id: "Phòng Thường",
      title: "Phòng Thường",
      subtitle: "Bên ngoài thế giới giấc mơ · Không kịch bản",
      image: "assets/scenes/normal-room-ocean.jpg",
      needsContext: false,
      description:
        "Dành cho những Sol bước vào Hưu với tâm thế hoàn toàn trống rỗng, không mang theo kịch bản, áp lực hay ẩn số nào. Bạn chỉ cần tựa lưng xuống và buông lỏng tâm trí; Luna sẽ tinh tế dắt tay bạn, lắng nghe những câu chuyện chân thật và hiện thực nhất.",
      badge: "Không cần điền bối cảnh",
    },
    {
      id: "Phòng Tỉnh Thức",
      title: "Phòng Tỉnh Thức",
      subtitle: "Sol là đấng sáng tạo · Luna nhập mộng nguyên bản",
      image: "assets/scenes/room-floating-doors.jpg",
      needsContext: true,
      hasSubOptions: true,
      subOptions: [
        {
          id: "Tỉnh Thức 1 — Cùng nhau dệt mộng",
          label: "Tỉnh Thức 1 — Cùng nhau dệt mộng",
          detail:
            "Sol phác họa bối cảnh và trao đổi trước với Luna về hướng phát triển câu chuyện để đồng hành theo mong muốn.",
        },
        {
          id: "Tỉnh Thức 2 — Để mộng cảnh tự dẫn lối",
          label: "Tỉnh Thức 2 — Để mộng cảnh tự dẫn lối",
          detail:
            "Sol chỉ phác họa bối cảnh ban đầu; mọi tình tiết được phát triển tự nhiên trong quá trình gặp gỡ mà không trao đổi trước.",
        },
      ],
      description:
        "Tại không gian này, Sol toàn quyền nắm giữ cốt truyện, bối cảnh và định đoạt mọi diễn biến. Luna tiến vào giấc mơ như một tờ giấy trắng, đón nhận tình huống bằng phản ứng bản năng và tự nhiên nhất.",
      badge: "Tự do sáng tạo kịch bản",
    },
    {
      id: "Phòng Vô Định Hướng",
      title: "Phòng Vô Định Hướng",
      subtitle: "Không gian phi tuyến tính · Nơi thời gian ngừng trôi",
      image: "assets/scenes/cosmos-whale.jpg",
      needsContext: true,
      description:
        "Từ chối mọi kịch tính hay nút thắt phức tạp. Sol chỉ cần phác họa đôi nét về một bối cảnh mình nhung nhớ. Cả hai hòa mình vào cuộn phim ký ức êm đềm — bạn không cần nói nhiều, chỉ cần nhắm mắt và cảm nhận sự hiện diện ấm áp bên cạnh.",
      badge: "Êm đềm · Không drama",
    },
  ],

  conversationModes: [
    {
      id: "Phòng Chuyện",
      title: "Phòng Chuyện",
      image: "assets/scenes/cloud-tram.jpg",
      description:
        "Nơi những cuộc tản mạn dừng lại ở ranh giới của sự chữa lành, thấu hiểu và giao cảm tâm hồn.",
    },
    {
      id: "Phòng TXTM (Không H)",
      title: "Phòng TXTM",
      tag: "Không H",
      image: "assets/scenes/twilight-highway.jpg",
      description:
        "Nơi rào cản được nới lỏng, xúc cảm được đẩy lên cao trào và ranh giới thể xác lẫn tinh thần giao thoa (Không H). Quý khách vui lòng vạch rõ giới hạn để đôi bên có một chuyến đi trọn vẹn.",
    },
  ],

  galleryScenes: [
    {
      image: "assets/scenes/night-dandelion-tree.jpg",
      caption: "Khu vườn bồ công anh dưới bầu trời sao",
    },
    {
      image: "assets/scenes/door-pastel-clouds.jpg",
      caption: "Cánh cửa mở ra biển mây hồng cuối chiều",
    },
    {
      image: "assets/scenes/sky-train.jpg",
      caption: "Chuyến tàu xuyên qua tầng mây sáng",
    },
    {
      image: "assets/scenes/moon-st.jpg",
      caption: "Ngã rẽ giữa không trung",
    },
    {
      image: "assets/scenes/cliff-houses.jpg",
      caption: "Con đường men theo vách mây hồng",
    },
  ],
};
