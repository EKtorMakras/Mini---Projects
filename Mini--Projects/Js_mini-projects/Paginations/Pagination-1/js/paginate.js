const paginate = (followers) => {
  const itemsPrePage = 9;
  const numberOfPages = Math.ceil(followers.length / itemsPrePage);

  const newFollowers = Array.from(
    {
      length: numberOfPages,
    },
    (_, index) => {
      const start = index * itemsPrePage;
      return followers.slice(start, start + itemsPrePage);
    }
  );

  return newFollowers;
};

export default paginate;
